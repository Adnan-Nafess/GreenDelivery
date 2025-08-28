const DeliveryBoy = require("../models/DeliveryBoy");

// Update live location
const updateLocation = async (req, res) => {
  try {
    const { lat, lng } = req.body;
    const deliveryBoyId = req.user._id; // assuming auth middleware for delivery boy

    const deliveryBoy = await DeliveryBoy.findByIdAndUpdate(
      deliveryBoyId,
      { currentLocation: { lat, lng } },
      { new: true }
    );

    res.json({ success: true, location: deliveryBoy.currentLocation });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get delivery boy location for a specific order
const getDeliveryLocation = async (req, res) => {
  try {
    const { orderId } = req.params;
    const order = await Order.findById(orderId).populate("restaurant");
    
    if (!order) return res.status(404).json({ success: false, message: "Order not found" });

    const deliveryBoy = await DeliveryBoy.findOne({ status: "OnDelivery", _id: order.deliveryBoy });
    
    res.json({ success: true, deliveryLocation: deliveryBoy?.currentLocation || null });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { updateLocation, getDeliveryLocation };
