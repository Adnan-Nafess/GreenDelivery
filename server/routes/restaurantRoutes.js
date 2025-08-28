const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { getRestaurants } = require("../controllers/restaurantController");

// Get restaurants by city (protected route)
router.get("/", auth, getRestaurants);

module.exports = router;
