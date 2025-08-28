const router = require("express").Router();
const { body, param, query } = require("express-validator");
const isAdmin = require("../middleware/adminAuth");
const { runValidation } = require("../middleware/validate");
const C = require("../controllers/adminRestaurant.controller");

router.use(isAdmin);

router.get(
  "/",
  [
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
    query("city").optional().isString(),
    query("search").optional().isString(),
    query("sort").optional().isString()
  ],
  runValidation,
  C.list
);

router.post(
  "/",
  [
    body("name").isString().notEmpty(),
    body("city").optional().isString(),
    body("priceLevel").optional().isInt({ min: 1, max: 3 }),
    body("lat").optional().isFloat(),
    body("lng").optional().isFloat()
  ],
  runValidation,
  C.create
);

router.put(
  "/:id",
  [param("id").isMongoId()],
  runValidation,
  C.update
);

router.delete(
  "/:id",
  [param("id").isMongoId()],
  runValidation,
  C.remove
);

module.exports = router;
