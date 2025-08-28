const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
  menuItem: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem", required: true },
  quantity: { type: Number, default: 1 }
});

const cartSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  items: [cartItemSchema],
  city: String, // optional, for delivery charge calculation
  lat: Number,  // optional, user location
  lng: Number   // optional, user location
}, { timestamps: true });

module.exports = mongoose.model("Cart", cartSchema);
