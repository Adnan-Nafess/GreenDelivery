const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { getMenuByRestaurant } = require("../controllers/menuController");

// Get menu items for a restaurant (protected route)
router.get("/:restaurantId", auth, getMenuByRestaurant);

module.exports = router;
