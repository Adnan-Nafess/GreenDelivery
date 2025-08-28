const router = require("express").Router();
const isAdmin = require("../middleware/adminAuth");
const C = require("../controllers/adminAnalytics.controller");

router.use(isAdmin);
router.get("/overview", C.overview);
router.get("/popular-restaurants", C.popularRestaurants);
router.get("/popular-items", C.popularItems);

module.exports = router;
