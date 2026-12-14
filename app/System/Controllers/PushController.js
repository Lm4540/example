const PushSubscription = require('../Models/PushSubscription');
const WebPushService = require('../WebPushService');

const PushController = {
    getPublicKey: async (req, res) => {
        return res.json({
            status: 'success',
            publicKey: WebPushService.getPublicKey()
        });
    },

    subscribe: async (req, res) => {
        try {
            const session = req.session?.userSession;
            if (!session || !session.id) {
                return res.status(401).json({ status: 'errorMessage', message: 'Sesión no válida' });
            }

            const sub = req.body.subscription || req.body;
            if (!sub || !sub.endpoint || !sub.keys || !sub.keys.p256dh || !sub.keys.auth) {
                return res.json({ status: 'errorMessage', message: 'Datos de suscripción incompletos' });
            }

            const userAgent = (req.headers['user-agent'] || '').slice(0, 255);
            const employeeId = session.employee ? session.employee.id : null;
            const sucursalId = session.employee ? session.employee.sucursal : null;

            const existing = await PushSubscription.findOne({
                where: { endpoint: sub.endpoint }
            });

            if (existing) {
                existing.user = session.id;
                existing.employee = employeeId;
                existing.sucursal = sucursalId;
                existing.p256dh = sub.keys.p256dh;
                existing.auth = sub.keys.auth;
                existing.user_agent = userAgent;
                await existing.save();
            } else {
                await PushSubscription.create({
                    user: session.id,
                    employee: employeeId,
                    sucursal: sucursalId,
                    endpoint: sub.endpoint,
                    p256dh: sub.keys.p256dh,
                    auth: sub.keys.auth,
                    user_agent: userAgent,
                });
            }

            return res.json({ status: 'success', message: 'Suscripción WebPush registrada' });
        } catch (error) {
            console.error('[PushController.subscribe]', error);
            return res.json({ status: 'errorMessage', message: error.message || 'Error al guardar suscripción' });
        }
    },

    unsubscribe: async (req, res) => {
        try {
            const endpoint = req.body.endpoint;
            if (!endpoint) {
                return res.json({ status: 'errorMessage', message: 'Endpoint requerido' });
            }
            await PushSubscription.destroy({ where: { endpoint } });
            return res.json({ status: 'success', message: 'Suscripción eliminada' });
        } catch (error) {
            console.error('[PushController.unsubscribe]', error);
            return res.json({ status: 'errorMessage', message: error.message || 'Error al eliminar suscripción' });
        }
    },

    sendTest: async (req, res) => {
        try {
            const session = req.session?.userSession;
            if (!session || !session.id) {
                return res.status(401).json({ status: 'errorMessage', message: 'Sesión no válida' });
            }

            const result = await global.sendWebPush(
                { userId: session.id },
                {
                    title: 'Notificaciones Activadas',
                    body: `Hola ${session.shortName || session.name || ''}, las notificaciones WebPush están funcionando correctamente.`,
                    url: '/'
                }
            );
            return res.json({ status: 'success', result });
        } catch (error) {
            console.error('[PushController.sendTest]', error);
            return res.json({ status: 'errorMessage', message: error.message || 'Error enviando notificación de prueba' });
        }
    }
};

module.exports = PushController;
