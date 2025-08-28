const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { placeOrder, getUserOrders } = require("../controllers/orderController");

// Place a new order
router.post("/checkout", auth, placeOrder);

// Get user's orders
router.get("/", auth, getUserOrders);

module.exports = router;
