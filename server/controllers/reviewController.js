const Review = require("../models/Review");

// 👉 Add Review
exports.addReview = async (req, res) => {
  try {
    const { restaurantId, rating, comment } = req.body;

    if (!restaurantId || !rating || !comment) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const review = await Review.create({
      user: req.user._id,
      restaurant: restaurantId,
      rating,
      comment,
    });

    res.status(201).json({ success: true, message: "Review submitted successfully", review });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// 👉 Get Reviews for a Restaurant
exports.getRestaurantReviews = async (req, res) => {
  try {
    const { restaurantId } = req.params;

    const reviews = await Review.find({ restaurant: restaurantId, status: "approved" })
      .populate("user", "phone email")
      .sort({ createdAt: -1 });

    res.json({ success: true, reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
