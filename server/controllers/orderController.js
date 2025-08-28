const Cart = require("../models/Cart");
const Order = require("../models/Order");
const { getDistanceFromLatLonInKm } = require("../utils/distance");

// Place Order
const placeOrder = async (req, res) => {
  try {
    const { address, phone, email, paymentMethod } = req.body;
    if (!address || !phone)
      return res.status(400).json({ success: false, message: "Address and phone are required" });

    const cart = await Cart.findOne({ user: req.user._id }).populate("items.menuItem");
    if (!cart || cart.items.length === 0)
      return res.status(400).json({ success: false, message: "Cart is empty" });

    const subtotal = cart.items.reduce(
      (acc, item) => acc + item.menuItem.price * item.quantity,
      0
    );

    // Calculate delivery charge
    const restaurantLat = cart.items[0].menuItem.restaurant.lat; 
    const restaurantLng = cart.items[0].menuItem.restaurant.lng;

    const distance = getDistanceFromLatLonInKm(
      restaurantLat,
      restaurantLng,
      address.lat,
      address.lng
    );
    const deliveryCharge = Math.ceil(distance * 10); // 10₹ per km

    const total = subtotal + deliveryCharge;

    const restaurantId = cart.items[0].menuItem.restaurant._id;

    const orderItems = cart.items.map(item => ({
      menuItem: item.menuItem._id,
      quantity: item.quantity,
      price: item.menuItem.price
    }));

    const order = await Order.create({
      user: req.user._id,
      restaurant: restaurantId,
      items: orderItems,
      subtotal,
      deliveryCharge,
      total,
      address,
      phone,
      email,
      paymentMethod,
      status: "Out for Delivery"
    });

    // Clear cart
    cart.items = [];
    await cart.save();

    res.json({ success: true, message: "Order placed successfully", order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get User Orders
const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).populate("items.menuItem").sort({ createdAt: -1 });
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { placeOrder, getUserOrders };
