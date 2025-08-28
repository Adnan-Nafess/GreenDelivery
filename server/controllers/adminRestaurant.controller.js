const Restaurant = require("../models/Restaurant");
const MenuItem = require("../models/MenuItem");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
const sendResponse = require("../utils/sendResponse");
const cloudinary = require("../config/cloudinary");

// List restaurants
exports.list = asyncHandler(async (req, res) => {
  const { page = 1, limit = 20, city, search, sort = "-createdAt" } = req.query;
  const q = {};
  if (city) q.city = city;
  if (search) q.name = { $regex: search, $options: "i" };

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Restaurant.find(q).sort(sort).skip(skip).limit(Number(limit)),
    Restaurant.countDocuments(q)
  ]);

  return sendResponse(res, { data: items, meta: { total, page: Number(page), limit: Number(limit) } });
});

// Create restaurant
exports.create = asyncHandler(async (req, res) => {
  const rest = await Restaurant.create(req.body);
  return sendResponse(res, { status: 201, message: "Restaurant created", data: rest });
});

// Update restaurant
exports.update = asyncHandler(async (req, res) => {
  const rest = await Restaurant.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!rest) throw new AppError("Restaurant not found", 404);
  return sendResponse(res, { message: "Restaurant updated", data: rest });
});

// Remove restaurant + cascade delete menu items and images
exports.remove = asyncHandler(async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) throw new AppError("Restaurant not found", 404);

  // Delete restaurant image from Cloudinary
  if (restaurant.image) {
    const publicId = extractCloudinaryPublicId(restaurant.image);
    if (publicId) await cloudinary.uploader.destroy(publicId);
  }

  // Find menu items of this restaurant
  const menuItems = await MenuItem.find({ restaurant: restaurant._id });
  for (const item of menuItems) {
    if (item.imagePublicId) {
      await cloudinary.uploader.destroy(item.imagePublicId);
    }
  }

  // Delete menu items
  await MenuItem.deleteMany({ restaurant: restaurant._id });

  // Delete restaurant
  await Restaurant.findByIdAndDelete(req.params.id);

  return sendResponse(res, { message: "Restaurant and its menu items deleted successfully" });
});

// Helper function to get Cloudinary public ID from URL
function extractCloudinaryPublicId(url) {
  try {
    const parts = url.split("/");
    const last = parts[parts.length - 1];
    return last.split(".")[0]; // filename without extension
  } catch {
    return null;
  }
}
