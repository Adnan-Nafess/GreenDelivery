const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { addToCart, updateCartItem, getCart } = require("../controllers/cartController");

router.get("/", auth, getCart);
router.post("/add", auth, addToCart);
router.put("/update", auth, updateCartItem);

module.exports = router;
