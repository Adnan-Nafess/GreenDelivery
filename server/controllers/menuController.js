const MenuItem = require("../models/MenuItem");

// Get menu items by restaurant
const getMenuByRestaurant = async (req, res) => {
  try {
    const { restaurantId } = req.params;

    if (!restaurantId) {
      return res.status(400).json({ success: false, message: "Restaurant ID is required" });
    }

    const menuItems = await MenuItem.find({ restaurant: restaurantId });

    if (!menuItems.length) {
      return res.json({ success: true, message: "No menu items found", menuItems: [] });
    }

    res.json({ success: true, menuItems });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { getMenuByRestaurant };
