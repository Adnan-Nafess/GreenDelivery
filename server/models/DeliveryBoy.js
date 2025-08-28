const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const deliveryBoySchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  email: { type: String, lowercase: true, trim: true },
  password: { type: String }, // optional; if you want login for boy app
  status: { type: String, enum: ["active", "inactive"], default: "active" },
  currentLocation: { lat: Number, lng: Number }
}, { timestamps: true });

deliveryBoySchema.pre("save", async function (next) {
  if (!this.isModified("password") || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

module.exports = mongoose.model("DeliveryBoy", deliveryBoySchema);
