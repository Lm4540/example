const router = require("express").Router();
const UtilsController = require('../System/Controllers/utilsController');
const Auth = require('../System/Middleware/Auth');
const { testMail } = require('../DTE/Controllers/mailer.service');
// Home page route.
router.get("/image_from_url", UtilsController.getImageFromUrl);
router.get('', UtilsController.index);
router.post('/revoke_order', UtilsController.revoke_order);
router.post('/apply_discount_10', UtilsController.apply_discount_10);
router.get('/process_clients/:sale(\\d+)', UtilsController.get_process_clients_for_sale);
router.post('/move_sale_to_varios', UtilsController.move_sale_to_varios);
router.post('/open_order', UtilsController.open_order);
router.post('/recalculate_cost_of_sale', UtilsController.recalcular_costo);

router.get('/clean_dir', UtilsController.cleanImagesDir);
router.get('/prods_to_delete', UtilsController.prods_to_delete);
router.get('/reporte1', UtilsController.reporte1);

router.get('/printer_test', UtilsController.printerTest);
router.get('/test_mail', testMail);
router.get('/finanzas_p', UtilsController.finanzasLuis);
router.get('/webpush_targets', UtilsController.webpush_targets);
router.post('/send_webpush', UtilsController.send_webpush);



module.exports = router;