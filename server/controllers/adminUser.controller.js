const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const sendResponse = require("../utils/sendResponse");

exports.list = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, search } = req.query;
  const q = {};
  if (search) q.phone = { $regex: search, $options: "i" };

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    User.find(q).sort("-createdAt").skip(skip).limit(Number(limit)).select("-__v"),
    User.countDocuments(q)
  ]);

  return sendResponse(res, { data: items, meta: { total, page: Number(page), limit: Number(limit) } });
});
