const mongoose = require("mongoose");
const MenuItem = require("./MenuItem");
const cloudinary = require("../config/cloudinary");

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  city: { type: String, index: true },
  address: String,
  cuisines: { type: [String], default: [] },
  rating: { type: Number, default: 0 },
  priceLevel: { type: Number, default: 2 },
  eta: { type: Number, default: 30 },
  image: String,
  lat: Number,
  lng: Number,
  isOpen: { type: Boolean, default: true }
}, { timestamps: true });

// Cascade delete menu items & images when restaurant is deleted
restaurantSchema.pre("findOneAndDelete", async function(next) {
  const doc = await this.model.findOne(this.getFilter());
  if (doc) {
    const menuItems = await MenuItem.find({ restaurant: doc._id });

    for (const item of menuItems) {
      if (item.imagePublicId) {
        await cloudinary.uploader.destroy(item.imagePublicId);
      }
    }

    await MenuItem.deleteMany({ restaurant: doc._id });
  }
  next();
});

module.exports = mongoose.model("Restaurant", restaurantSchema);
