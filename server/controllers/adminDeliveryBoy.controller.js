const DeliveryBoy = require("../models/DeliveryBoy");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
const sendResponse = require("../utils/sendResponse");

exports.list = asyncHandler(async (req, res) => {
  const items = await DeliveryBoy.find().sort("-createdAt");
  return sendResponse(res, { data: items });
});

exports.create = asyncHandler(async (req, res) => {
  const boy = await DeliveryBoy.create(req.body);
  return sendResponse(res, { status: 201, message: "Delivery boy created", data: boy });
});

exports.update = asyncHandler(async (req, res) => {
  const boy = await DeliveryBoy.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!boy) throw new AppError("Delivery boy not found", 404);
  return sendResponse(res, { message: "Updated", data: boy });
});

exports.remove = asyncHandler(async (req, res) => {
  const deleted = await DeliveryBoy.findByIdAndDelete(req.params.id);
  if (!deleted) throw new AppError("Delivery boy not found", 404);
  return sendResponse(res, { message: "Deleted" });
});
