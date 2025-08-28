const router = require("express").Router();
const { param, body, query } = require("express-validator");
const isAdmin = require("../middleware/adminAuth");
const { runValidation } = require("../middleware/validate");
const C = require("../controllers/adminOrder.controller");

router.use(isAdmin);

router.get(
  "/",
  [
    query("page").optional().isInt({ min: 1 }),
    query("limit").optional().isInt({ min: 1, max: 100 }),
    query("status").optional().isString(),
    query("userId").optional().isMongoId(),
    query("restaurantId").optional().isMongoId()
  ],
  runValidation,
  C.list
);

router.put(
  "/:id/status",
  [param("id").isMongoId(), body("status").isString().notEmpty()],
  runValidation,
  C.updateStatus
);

router.put(
  "/:id/assign",
  [param("id").isMongoId(), body("deliveryBoyId").isMongoId()],
  runValidation,
  C.assignDeliveryBoy
);

module.exports = router;
