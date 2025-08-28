const express = require("express");
const { addReview, getRestaurantReviews } = require("../controllers/reviewController");
const auth = require("../middleware/auth");

const router = express.Router();

router.post("/add", auth, addReview);
router.get("/:restaurantId", getRestaurantReviews);

module.exports = router;
