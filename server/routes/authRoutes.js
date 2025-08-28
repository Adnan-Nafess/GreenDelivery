const express = require("express");
const router = express.Router();
// const auth = require("../middleware/auth");
const { sendOtpController, verifyOtpController } = require("../controllers/authController");

// Send OTP
router.post("/send-otp", sendOtpController);

// Verify OTP
router.post("/verify-otp", verifyOtpController);

module.exports = router;
