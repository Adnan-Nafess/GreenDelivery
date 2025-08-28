const User = require("../models/User");

// Get profile
const getProfile = (req, res) => {
  res.json(req.user);
};

// Update profile
const updateProfile = async (req, res) => {
  const { name, email } = req.body;
  const user = await User.findByIdAndUpdate(req.user._id, { name, email }, { new: true });
  res.json({ success: true, message: "Profile updated", user });
};

// Add address
const addAddress = async (req, res) => {
  const user = req.user;
  user.addresses.push(req.body);
  await user.save();
  res.json({ success: true, message: "Address added", addressId: user.addresses[user.addresses.length-1]._id });
};

// Get addresses
const getAddresses = (req, res) => {
  res.json(req.user.addresses);
};

module.exports = { getProfile, updateProfile, addAddress, getAddresses };
