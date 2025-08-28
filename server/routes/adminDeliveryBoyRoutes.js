const router = require("express").Router();
const { body, param } = require("express-validator");
const isAdmin = require("../middleware/adminAuth");
const { runValidation } = require("../middleware/validate");
const C = require("../controllers/adminDeliveryBoy.controller");

router.use(isAdmin);

router.get("/", C.list);

router.post(
  "/",
  [body("name").isString().notEmpty(), body("phone").isString().notEmpty(), body("email").optional().isEmail()],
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
