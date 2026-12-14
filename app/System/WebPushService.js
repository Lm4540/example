const webpush = require('web-push');
const { Op } = require('sequelize');
const PushSubscription = require('./Models/PushSubscription');

let isConfigured = false;

const initVapid = () => {
    const publicKey = process.env.VAPID_PUBLIC_KEY;
    const privateKey = process.env.VAPID_PRIVATE_KEY;
    const subject = process.env.VAPID_SUBJECT || 'mailto:admin@riverasgroup.com';

    if (publicKey && privateKey) {
        try {
            webpush.setVapidDetails(subject, publicKey, privateKey);
            isConfigured = true;
        } catch (err) {
            console.error('[WebPush] Error configurando VAPID:', err.message);
            isConfigured = false;
        }
    } else {
        console.warn('[WebPush] VAPID_PUBLIC_KEY o VAPID_PRIVATE_KEY no configuradas en .env');
    }
};

initVapid();

const buildPayload = (payload = {}) => {
    return JSON.stringify({
        title: payload.title || 'Riveras Group',
        body: payload.body || '',
        icon: payload.icon || '/favicon.ico',
        badge: payload.badge || '/favicon.ico',
        url: payload.url || '/',
        tag: payload.tag || undefined,
        data: payload.data || {},
        timestamp: Date.now(),
    });
};

const dispatchToSubscriptions = async (subscriptions, payload) => {
    if (!isConfigured) {
        initVapid();
        if (!isConfigured) {
            return { status: 'error', message: 'WebPush no configurado (faltan claves VAPID)', sent: 0, failed: 0 };
        }
    }

    if (!subscriptions || subscriptions.length === 0) {
        return { status: 'ok', sent: 0, failed: 0, removed: 0 };
    }

    const serialized = buildPayload(payload);
    let sent = 0;
    let failed = 0;
    let removed = 0;

    await Promise.all(subscriptions.map(async (sub) => {
        const pushSub = {
            endpoint: sub.endpoint,
            keys: {
                p256dh: sub.p256dh,
                auth: sub.auth,
            }
        };

        try {
            await webpush.sendNotification(pushSub, serialized);
            sent++;
        } catch (err) {
            failed++;
            if (err.statusCode === 404 || err.statusCode === 410) {
                // Suscripción expirada o revocada por el navegador -> limpiar
                try {
                    await PushSubscription.destroy({ where: { id: sub.id } });
                    removed++;
                } catch (delErr) {
                    console.error('[WebPush] Error eliminando suscripción expirada:', delErr.message);
                }
            } else {
                console.error('[WebPush] Error enviando notificación:', err.statusCode || '', err.message);
            }
        }
    }));

    return { status: 'ok', sent, failed, removed };
};

const WebPushService = {
    isConfigured: () => isConfigured,

    getPublicKey: () => process.env.VAPID_PUBLIC_KEY || '',

    /**
     * Enviar notificación a un usuario (user.id) o arreglo de user.ids
     */
    sendToUser: async (userId, payload) => {
        try {
            const ids = Array.isArray(userId) ? userId : [userId];
            const subs = await PushSubscription.findAll({
                where: { user: { [Op.in]: ids } }
            });
            return await dispatchToSubscriptions(subs, payload);
        } catch (err) {
            console.error('[WebPush] sendToUser error:', err.message);
            return { status: 'error', message: err.message, sent: 0, failed: 0 };
        }
    },

    /**
     * Enviar notificación a un empleado (employee.id) o arreglo de employee.ids
     */
    sendToEmployee: async (employeeId, payload) => {
        try {
            const ids = Array.isArray(employeeId) ? employeeId : [employeeId];
            const subs = await PushSubscription.findAll({
                where: { employee: { [Op.in]: ids } }
            });
            return await dispatchToSubscriptions(subs, payload);
        } catch (err) {
            console.error('[WebPush] sendToEmployee error:', err.message);
            return { status: 'error', message: err.message, sent: 0, failed: 0 };
        }
    },

    /**
     * Enviar notificación a todos los usuarios suscritos de una sucursal
     */
    sendToSucursal: async (sucursalId, payload) => {
        try {
            const ids = Array.isArray(sucursalId) ? sucursalId : [sucursalId];
            const subs = await PushSubscription.findAll({
                where: { sucursal: { [Op.in]: ids } }
            });
            return await dispatchToSubscriptions(subs, payload);
        } catch (err) {
            console.error('[WebPush] sendToSucursal error:', err.message);
            return { status: 'error', message: err.message, sent: 0, failed: 0 };
        }
    },

    /**
     * Enviar notificación a todos los usuarios suscritos
     */
    sendToAll: async (payload) => {
        try {
            const subs = await PushSubscription.findAll();
            return await dispatchToSubscriptions(subs, payload);
        } catch (err) {
            console.error('[WebPush] sendToAll error:', err.message);
            return { status: 'error', message: err.message, sent: 0, failed: 0 };
        }
    },

    /**
     * Método global unificado: global.sendWebPush(target, payload)
     * - target: number | { userId } | { employeeId } | { sucursalId } | { all: true }
     * - payload: { title, body, url, icon, badge, tag, data }
     */
    send: async (target, payload) => {
        if (typeof target === 'number' || typeof target === 'string') {
            return await WebPushService.sendToUser(Number(target), payload);
        }
        if (target && typeof target === 'object') {
            if (target.userId !== undefined) {
                return await WebPushService.sendToUser(target.userId, payload);
            }
            if (target.employeeId !== undefined) {
                return await WebPushService.sendToEmployee(target.employeeId, payload);
            }
            if (target.sucursalId !== undefined) {
                return await WebPushService.sendToSucursal(target.sucursalId, payload);
            }
            if (target.all === true) {
                return await WebPushService.sendToAll(payload);
            }
        }
        return { status: 'error', message: 'Destino WebPush no válido', sent: 0, failed: 0 };
    }
};

module.exports = WebPushService;
