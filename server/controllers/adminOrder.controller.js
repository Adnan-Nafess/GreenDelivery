const Order = require("../models/Order");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
const sendResponse = require("../utils/sendResponse");

exports.list = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, status, userId, restaurantId } = req.query;
  const q = {};
  if (status) q.status = status;
  if (userId) q.user = userId;
  if (restaurantId) q.restaurant = restaurantId;

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Order.find(q).populate("user", "phone").populate("restaurant", "name").sort("-createdAt").skip(skip).limit(Number(limit)),
    Order.countDocuments(q)
  ]);

  return sendResponse(res, { data: items, meta: { total, page: Number(page), limit: Number(limit) } });
});

exports.updateStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const allowed = ["Placed", "Preparing", "Out for Delivery", "Delivered", "Cancelled"];
  if (!allowed.includes(status)) throw new AppError("Invalid status", 400);

  const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
  if (!order) throw new AppError("Order not found", 404);

  return sendResponse(res, { message: "Order status updated", data: order });
});

exports.assignDeliveryBoy = asyncHandler(async (req, res) => {
  const { deliveryBoyId } = req.body;
  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { deliveryBoy: deliveryBoyId, status: "Out for Delivery" },
    { new: true }
  );
  if (!order) throw new AppError("Order not found", 404);
  return sendResponse(res, { message: "Order assigned", data: order });
});
