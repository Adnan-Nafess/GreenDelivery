const router = require("express").Router();
const { body } = require("express-validator");
const { runValidation } = require("../middleware/validate");
const { adminAuthLimiter } = require("../middleware/rateLimit");
const C = require("../controllers/adminAuth.controller");


router.post(
  "/seed",
  adminAuthLimiter,
  [body("email").isEmail(), body("password").isLength({ min: 6 }), body("name").optional().isString()],
  runValidation,
  C.seed
);

router.post(
  "/login",
  adminAuthLimiter,
  [body("email").isEmail(), body("password").isLength({ min: 6 })],
  runValidation,
  C.login
);

module.exports = router;
