const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
  menuItem: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem", required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true } // snapshot price
});

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
  items: [orderItemSchema],
  subtotal: { type: Number, required: true },
  deliveryCharge: { type: Number, required: true },
  total: { type: Number, required: true },
  address: {
    line1: String,
    line2: String,
    city: String,
    state: String,
    pincode: String,
    lat: Number,
    lng: Number
  },
  phone: { type: String, required: true },
  email: String,
  paymentMethod: { type: String, enum: ["COD", "Online"], default: "COD" },
  status: { type: String, enum: ["Pending", "Confirmed", "Preparing", "OutForDelivery", "Delivered"], default: "Pending" }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
