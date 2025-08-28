const Cart = require("../models/Cart");
const MenuItem = require("../models/MenuItem");

// Add item to cart
const addToCart = async (req, res) => {
  try {
    const { menuItemId, quantity } = req.body;
    if (!menuItemId) return res.status(400).json({ success: false, message: "menuItemId is required" });

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    const itemIndex = cart.items.findIndex(item => item.menuItem.toString() === menuItemId);
    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity || 1;
    } else {
      cart.items.push({ menuItem: menuItemId, quantity: quantity || 1 });
    }

    await cart.save();
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update item quantity
const updateCartItem = async (req, res) => {
  try {
    const { menuItemId, quantity } = req.body;
    if (!menuItemId || quantity == null) return res.status(400).json({ success: false, message: "menuItemId and quantity are required" });

    const cart = await Cart.findOne({ user: req.user._id });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    const item = cart.items.find(i => i.menuItem.toString() === menuItemId);
    if (!item) return res.status(404).json({ success: false, message: "Item not in cart" });

    if (quantity <= 0) {
      cart.items = cart.items.filter(i => i.menuItem.toString() !== menuItemId);
    } else {
      item.quantity = quantity;
    }

    await cart.save();
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Get cart with subtotal + delivery charge (₹10/km)
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate("items.menuItem");
    if (!cart) return res.json({ success: true, items: [], subtotal: 0, deliveryCharge: 0, total: 0 });

    const subtotal = cart.items.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0);
    // deliveryCharge can be calculated from lat/lng later
    const deliveryCharge = 0; 
    const total = subtotal + deliveryCharge;

    res.json({ success: true, items: cart.items, subtotal, deliveryCharge, total });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = { addToCart, updateCartItem, getCart };
