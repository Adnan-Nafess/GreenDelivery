const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth"); // for delivery boy auth
const { updateLocation, getDeliveryLocation } = require("../controllers/deliveryBoyController");

// Update delivery boy location
router.post("/location", auth, updateLocation);

// Get delivery boy location for an order
router.get("/location/:orderId", auth, getDeliveryLocation);

module.exports = router;
