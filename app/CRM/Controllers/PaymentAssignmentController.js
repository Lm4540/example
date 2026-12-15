const Client = require('../Models/Client');
const Sale = require('../Models/Sale');
const SalePayment = require('../Models/SalePayment');
const ClientObservation = require('../Models/ClientObservation');
const DTE = require('../../DTE/Models/DTE');
const InvoiceSeries = require('../Models/InvoiceSerie');
const Sucursal = require('../../Inventory/Models/Sucursal');
const Helper = require('../../System/Helpers');
const sequelize = require('../../DataBase/DataBase');
const { Op } = require('sequelize');

const ALLOWED_USER_IDS = [1, 20];

const isAllowedUser = (req) => {
    const uid = Number(req.session?.userSession?.id);
    return ALLOWED_USER_IDS.includes(uid);
};

const statusLabels = {
    'process': 'Orden Abierta',
    'prepared': 'Paquete Armado',
    'transport': 'Paquete en ruta',
    'delivered': 'Entregado, Remuneración pendiente',
    'collected': 'Remuneración recibida',
    'revoking': 'Solicitud de Liberación',
    'revoked': 'Orden cancelada',
    'delivery_failed': 'Entrega Fallida',
    'to_resend': 'Para Reenvío',
    'closed': 'Orden cerrada / En espera de preparación',
};

const PaymentAssignmentController = {

    viewPaymentSales: async (req, res, next) => {
        try {
            const payment = await SalePayment.findByPk(req.params.id);
            if (!payment) {
                return Helper.notFound(req, res, 'Pago no encontrado');
            }

            const cliente = await Client.findByPk(payment.client);
            const sucursal = payment.sucursal ? await Sucursal.findByPk(payment.sucursal) : null;

            const linkedEntries = Array.isArray(payment.sales) ? payment.sales : [];
            const saleIds = [...new Set(linkedEntries.map(e => Number(e.id)).filter(Boolean))];
            const amountBySale = {};
            linkedEntries.forEach(e => {
                const sid = Number(e.id);
                amountBySale[sid] = Helper.fix_number((amountBySale[sid] || 0) + (Number.parseFloat(e.amount) || 0));
            });

            const salesRaw = saleIds.length > 0
                ? await Sale.findAll({
                    where: { id: { [Op.in]: saleIds } },
                    order: [['id', 'DESC']]
                })
                : [];

            const dteIds = salesRaw
                .filter(s => s.invoice_type === 'dte' && s.invoice_number)
                .map(s => s.invoice_number);
            const dtesMap = {};
            if (dteIds.length > 0) {
                const dtes = await DTE.findAll({ where: { id: { [Op.in]: dteIds } }, raw: true });
                dtes.forEach(d => { dtesMap[d.id] = d; });
            }

            const serieIds = [...new Set(salesRaw
                .filter(s => s.invoice_type !== 'dte' && s.invoce_serie)
                .map(s => s.invoce_serie))];
            const seriesMap = {};
            if (serieIds.length > 0) {
                const series = await InvoiceSeries.findAll({ where: { id: { [Op.in]: serieIds } }, raw: true });
                series.forEach(sr => { seriesMap[sr.id] = sr; });
            }

            const relatedSales = salesRaw.map(s => {
                const total = Helper.fix_number(Number.parseFloat(s.balance || 0) + Number.parseFloat(s.delivery_amount || 0));
                const dte = (s.invoice_type === 'dte' && s.invoice_number) ? (dtesMap[s.invoice_number] || null) : null;
                const serie = (s.invoice_type !== 'dte' && s.invoce_serie) ? (seriesMap[s.invoce_serie] || null) : null;
                return {
                    id: s.id,
                    total,
                    collected: Number.parseFloat(s.collected || 0),
                    assigned_from_payment: amountBySale[s.id] || 0,
                    _status: s._status,
                    createdAt: s.createdAt,
                    invoice_type: s.invoice_type,
                    invoice_number: s.invoice_number,
                    dte,
                    serie
                };
            });

            return res.render('CRM/Sales/viewPaymentSales', {
                pageTitle: `Pago ID: ${payment.id}`,
                payment,
                cliente,
                sucursal,
                relatedSales,
                status: statusLabels
            });
        } catch (error) {
            console.error('[PaymentAssignmentController.viewPaymentSales]', error);
            return next(error);
        }
    },

    assignView: async (req, res, next) => {
        try {
            if (!isAllowedUser(req)) {
                return res.status(403).render('Common/403', { pageTitle: 'Acceso Denegado' });
            }

            const client = await Client.findByPk(req.params.id);
            if (!client) {
                return Helper.notFound(req, res, 'Cliente no encontrado');
            }

            const allPayments = await SalePayment.findAll({
                where: { client: client.id },
                order: [['id', 'DESC']],
                limit: 100
            });

            const availablePayments = allPayments.filter(p => Helper.fix_number(Number(p.amount) - Number(p.asigned_amount)) > 0);
            const assignedPayments = allPayments.filter(p => Number(p.asigned_amount) > 0);

            const allSales = await Sale.findAll({
                where: {
                    client: client.id,
                    _status: { [Op.notIn]: ['revoked'] }
                },
                order: [['id', 'DESC']],
                limit: 100
            });

            const pendingSales = allSales.filter(s => {
                const total = Helper.fix_number(Number(s.balance || 0) + Number(s.delivery_amount || 0));
                const collected = Helper.fix_number(Number(s.collected || 0));
                return Helper.fix_number(total - collected) > 0;
            });

            return res.render('CRM/Client/assignPayments', {
                pageTitle: `Asignar Pagos - ${client.name}`,
                cliente: client,
                availablePayments,
                assignedPayments,
                pendingSales,
                statusLabels
            });
        } catch (error) {
            console.error('[PaymentAssignmentController.assignView]', error);
            return next(error);
        }
    },

    unassignPayment: async (req, res) => {
        try {
            if (!isAllowedUser(req)) {
                return res.status(403).json({ status: 'errorMessage', message: 'No tienes permiso para realizar esta operación' });
            }

            const paymentId = Number.parseInt(req.body.payment_id);
            const targetSaleId = req.body.sale_id ? Number.parseInt(req.body.sale_id) : null;

            if (!paymentId || Number.isNaN(paymentId)) {
                return res.json({ status: 'errorMessage', message: 'Pago no especificado' });
            }

            const result = await sequelize.transaction(async (t) => {
                const payment = await SalePayment.findByPk(paymentId, { transaction: t });
                if (!payment) {
                    throw new Error('Pago no encontrado');
                }

                const linkedSales = Array.isArray(payment.sales) ? [...payment.sales] : [];
                if (linkedSales.length === 0 && Number(payment.asigned_amount) <= 0) {
                    throw new Error('Este pago no tiene ventas asignadas');
                }

                const toUnassign = targetSaleId
                    ? linkedSales.filter(s => Number(s.id) === targetSaleId)
                    : linkedSales;

                if (targetSaleId && toUnassign.length === 0) {
                    throw new Error('Este pago no está asignado a la venta indicada');
                }

                let totalUnassigned = 0.00;
                const affectedSales = [];

                for (let i = 0; i < toUnassign.length; i++) {
                    const entry = toUnassign[i];
                    const amountToRemove = Helper.fix_number(Number.parseFloat(entry.amount) || 0);
                    const sale = await Sale.findByPk(entry.id, { transaction: t });

                    if (sale) {
                        if (sale.locked == true || sale.locked == 1) {
                            throw new Error(`La venta #${sale.id} está bloqueada y no puede modificarse`);
                        }

                        const currentCollected = Number.parseFloat(sale.collected) || 0;
                        sale.collected = Math.max(0, Helper.fix_number(currentCollected - amountToRemove));

                        const salePays = Array.isArray(sale.payments) ? sale.payments : [];
                        sale.payments = salePays.filter(sp => Number(sp.id) !== Number(payment.id));

                        const totalSale = Helper.fix_number(Number.parseFloat(sale.balance || 0) + Number.parseFloat(sale.delivery_amount || 0));
                        if (sale._status === 'collected' && sale.collected < totalSale) {
                            sale._status = sale.delivered_by ? 'delivered' : 'closed';
                        }

                        await sale.save({ transaction: t });
                        affectedSales.push({
                            id: sale.id,
                            balance: sale.balance,
                            delivery_amount: sale.delivery_amount,
                            collected: sale.collected,
                            _status: sale._status,
                            removed_amount: amountToRemove
                        });
                    }
                    totalUnassigned = Helper.fix_number(totalUnassigned + amountToRemove);
                }

                if (targetSaleId) {
                    payment.sales = linkedSales.filter(s => Number(s.id) !== targetSaleId);
                    payment.asigned_amount = Math.max(0, Helper.fix_number(Number(payment.asigned_amount) - totalUnassigned));
                } else {
                    payment.sales = [];
                    payment.asigned_amount = 0.00;
                }
                await payment.save({ transaction: t });

                await ClientObservation.create({
                    client: payment.client,
                    createdBy: req.session?.userSession?.shortName || 'Sistema',
                    observation: `<p>Pago #${payment.id} desasignado por $${Helper.money_format(totalUnassigned)}. Ventas afectadas: ${affectedSales.map(s => '#' + s.id + ' (-$' + Helper.money_format(s.removed_amount) + ')').join(', ') || 'Ninguna'}.</p>`
                }, { transaction: t });

                return { payment, affectedSales, totalUnassigned };
            });

            return res.json({
                status: 'success',
                message: `Pago #${paymentId} desasignado correctamente ($${Helper.money_format(result.totalUnassigned)} liberados)`,
                data: result
            });
        } catch (error) {
            console.error('[PaymentAssignmentController.unassignPayment]', error);
            return res.json({
                status: 'errorMessage',
                message: error.message || 'No se pudo desasignar el pago'
            });
        }
    },

    assignManual: async (req, res) => {
        try {
            if (!isAllowedUser(req)) {
                return res.status(403).json({ status: 'errorMessage', message: 'No tienes permiso para realizar esta operación' });
            }

            const paymentId = Number.parseInt(req.body.payment_id);
            const saleId = Number.parseInt(req.body.sale_id);
            const requestedAmount = req.body.amount !== undefined && req.body.amount !== null && req.body.amount !== ''
                ? Number.parseFloat(req.body.amount)
                : null;

            if (!paymentId || !saleId) {
                return res.json({ status: 'errorMessage', message: 'Debe indicar el pago y la venta destino' });
            }

            const result = await sequelize.transaction(async (t) => {
                const payment = await SalePayment.findByPk(paymentId, { transaction: t });
                const sale = await Sale.findByPk(saleId, { transaction: t });

                if (!payment) throw new Error('Pago no encontrado');
                if (!sale) throw new Error('Venta no encontrada');
                if (Number(payment.client) !== Number(sale.client)) {
                    throw new Error('El pago y la venta no pertenecen al mismo cliente');
                }
                if (sale._status === 'revoked') {
                    throw new Error(`La venta #${sale.id} está anulada`);
                }
                if (sale.locked == true || sale.locked == 1) {
                    throw new Error(`La venta #${sale.id} está bloqueada`);
                }

                const pagoDisponible = Helper.fix_number(Number(payment.amount) - Number(payment.asigned_amount));
                if (pagoDisponible <= 0) {
                    throw new Error('Este pago ya no tiene saldo disponible para asignar');
                }

                const totalVenta = Helper.fix_number(Number(sale.balance || 0) + Number(sale.delivery_amount || 0));
                const ventaPendiente = Helper.fix_number(totalVenta - Number(sale.collected || 0));
                if (ventaPendiente <= 0) {
                    throw new Error(`La venta #${sale.id} ya está completamente pagada`);
                }

                const maxAssignable = Helper.fix_number(Math.min(pagoDisponible, ventaPendiente));
                const assignAmount = requestedAmount !== null ? Helper.fix_number(requestedAmount) : maxAssignable;

                if (Number.isNaN(assignAmount) || assignAmount <= 0) {
                    throw new Error('El monto a asignar debe ser mayor a $0.00');
                }
                if (assignAmount > pagoDisponible) {
                    throw new Error(`El monto ($${Helper.money_format(assignAmount)}) excede el saldo disponible del pago ($${Helper.money_format(pagoDisponible)})`);
                }
                if (assignAmount > ventaPendiente) {
                    throw new Error(`El monto ($${Helper.money_format(assignAmount)}) excede el saldo pendiente de la venta ($${Helper.money_format(ventaPendiente)})`);
                }

                // Actualizar payment.sales y asigned_amount
                const pSales = Array.isArray(payment.sales) ? [...payment.sales] : [];
                const existingPSale = pSales.find(s => Number(s.id) === Number(sale.id));
                if (existingPSale) {
                    existingPSale.amount = Helper.fix_number(Number(existingPSale.amount) + assignAmount);
                } else {
                    pSales.push({ id: sale.id, amount: assignAmount });
                }
                payment.sales = pSales;
                payment.asigned_amount = Helper.fix_number(Number(payment.asigned_amount) + assignAmount);
                await payment.save({ transaction: t });

                // Actualizar sale.payments, collected y _status
                const sPays = Array.isArray(sale.payments) ? [...sale.payments] : [];
                const existingSPay = sPays.find(p => Number(p.id) === Number(payment.id));
                if (existingSPay) {
                    existingSPay.amount = Helper.fix_number(Number(existingSPay.amount) + assignAmount);
                } else {
                    sPays.push({ id: payment.id, amount: assignAmount });
                }
                sale.payments = sPays;
                sale.collected = Helper.fix_number(Number(sale.collected || 0) + assignAmount);

                if (sale._status === 'delivered' && sale.collected >= totalVenta) {
                    sale._status = 'collected';
                }
                await sale.save({ transaction: t });

                await ClientObservation.create({
                    client: payment.client,
                    createdBy: req.session?.userSession?.shortName || 'Sistema',
                    observation: `<p>Asignación manual: Pago #${payment.id} aplicado a Venta #${sale.id} por $${Helper.money_format(assignAmount)}.</p>`
                }, { transaction: t });

                return {
                    payment,
                    sale,
                    assigned_amount: assignAmount,
                    remaining_payment: Helper.fix_number(Number(payment.amount) - Number(payment.asigned_amount)),
                    remaining_sale: Helper.fix_number(totalVenta - Number(sale.collected))
                };
            });

            return res.json({
                status: 'success',
                message: `Asignados $${Helper.money_format(result.assigned_amount)} del Pago #${paymentId} a la Venta #${saleId}`,
                data: result
            });
        } catch (error) {
            console.error('[PaymentAssignmentController.assignManual]', error);
            return res.json({
                status: 'errorMessage',
                message: error.message || 'No se pudo asignar el pago'
            });
        }
    }

};

module.exports = PaymentAssignmentController;
