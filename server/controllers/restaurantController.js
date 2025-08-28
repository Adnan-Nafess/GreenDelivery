const Restaurant = require("../models/Restaurant");

// Get restaurants by city or lat/lng
const getRestaurants = async (req, res) => {
  try {
    const { city } = req.query;

    if (!city) {
      return res.status(400).json({ success: false, message: "City is required" });
    }

    const restaurants = await Restaurant.find({ city });

    if (!restaurants.length) {
      return res.json({ success: true, message: `No restaurants found in ${city}`, restaurants: [] });
    }

    res.json({ success: true, restaurants });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getRestaurants };
