const router = require("express").Router();
const UtilsController = require("../System/Controllers/utilsController");
const PushController = require("../System/Controllers/PushController");
const Auth = require('../System/Middleware/Auth');
// Home page route.
router.get("/icons", function (req, res) {
    
    res.render("Common/Icons.ejs", {pageTitle: 'Icons Example'});
});

router.get("/tools", function (req, res) {
    
    res.render("Common/Icons.ejs", {pageTitle: 'Icons Example'});
});

router.get('/revision', UtilsController.revision_de_totales);
router.get('/execute', UtilsController.execute_sql);

// WebPush Notifications
router.get('/push/public-key', PushController.getPublicKey);
router.post('/push/subscribe', PushController.subscribe);
router.post('/push/unsubscribe', PushController.unsubscribe);
router.post('/push/test', PushController.sendTest);


module.exports = router;