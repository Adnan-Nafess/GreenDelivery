const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema({
  label: String,
  line1: String,
  line2: String,
  city: String,
  state: String,
  pincode: String,
  lat: Number,
  lng: Number
});

const userSchema = new mongoose.Schema({
  phone: { type: String, required: true, unique: true }, // required for login
  name: { type: String },   // optional, can be added later
  email: { type: String },  // optional
  addresses: [addressSchema], // optional at signup
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Restaurant" }]
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
