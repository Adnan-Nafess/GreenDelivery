const router = require("express").Router();
const { query } = require("express-validator");
const isAdmin = require("../middleware/adminAuth");
const { runValidation } = require("../middleware/validate");
const C = require("../controllers/adminUser.controller");

router.use(isAdmin);

router.get(
  "/",
  [query("page").optional().isInt({ min: 1 }), query("limit").optional().isInt({ min: 1, max: 100 }), query("search").optional().isString()],
  runValidation,
  C.list
);

module.exports = router;
