const express = require("express");
const { getAllReviews, updateReviewStatus, deleteReview } = require("../controllers/adminReviewController");
const adminAuth = require("../middleware/adminAuth");

const router = express.Router();

router.get("/", adminAuth, getAllReviews);
router.put("/:reviewId/status", adminAuth, updateReviewStatus);
router.delete("/:reviewId", adminAuth, deleteReview);

module.exports = router;
