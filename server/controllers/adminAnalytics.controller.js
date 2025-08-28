const Order = require("../models/Order");
const Restaurant = require("../models/Restaurant");
const User = require("../models/User");
const MenuItem = require("../models/MenuItem");
const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/sendResponse");

exports.overview = asyncHandler(async (req, res) => {
  const [totalUsers, totalOrders, revenueAgg, activeRestaurants] = await Promise.all([
    User.countDocuments(),
    Order.countDocuments(),
    Order.aggregate([{ $group: { _id: null, sum: { $sum: "$total" } } }]),
    Restaurant.countDocuments({ isOpen: true })
  ]);

  return sendResponse(res, {
    data: {
      totalUsers,
      totalOrders,
      totalRevenue: revenueAgg[0]?.sum || 0,
      activeRestaurants
    }
  });
});

exports.popularRestaurants = asyncHandler(async (req, res) => {
  const data = await Order.aggregate([
    { $group: { _id: "$restaurant", orders: { $sum: 1 }, revenue: { $sum: "$total" } } },
    { $sort: { orders: -1 } },
    { $limit: 10 }
  ]);
  return sendResponse(res, { data });
});

exports.popularItems = asyncHandler(async (req, res) => {
  const data = await Order.aggregate([
    { $unwind: "$items" },
    { $group: { _id: "$items.menuItem", qty: { $sum: "$items.quantity" }, revenue: { $sum: { $multiply: ["$items.quantity", "$items.price"] } } } },
    { $sort: { qty: -1 } },
    { $limit: 10 }
  ]);
  return sendResponse(res, { data });
});
