const MenuItem = require("../models/MenuItem");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
const sendResponse = require("../utils/sendResponse");
const cloudinary = require("../config/cloudinary");
const Restaurant = require("../models/Restaurant");

// Cloudinary upload helper (buffer se)
const streamUpload = (buffer, folder = "menu_images") => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream({ folder }, (error, result) => {
      if (error) return reject(error);
      resolve(result);
    });
    stream.end(buffer);
  });
};

// List menu items
exports.listByRestaurant = asyncHandler(async (req, res) => {
  const { page = 1, limit = 50, category } = req.query;
  const query = { restaurant: req.params.id };
  if (category) query.category = category;

  const skip = (Number(page) - 1) * Number(limit);

  const [items, total] = await Promise.all([
    MenuItem.find(query).sort("-createdAt").skip(skip).limit(Number(limit)),
    MenuItem.countDocuments(query),
  ]);

  return sendResponse(res, {
    data: items,
    meta: { total, page: Number(page), limit: Number(limit) },
  });
});

// Create menu item
exports.create = asyncHandler(async (req, res) => {
  const { name, price, category = "", veg = false, imageUrl, description = "" } = req.body;

  if (!name || !price) throw new AppError("Name and Price are required", 400);
  const numericPrice = Number(price);
  if (isNaN(numericPrice)) throw new AppError("Price must be a number", 400);

  let finalImageUrl = null;
  let imagePublicId = null;

  if (req.file) {
    const uploadResult = await streamUpload(req.file.buffer);
    finalImageUrl = uploadResult.secure_url;
    imagePublicId = uploadResult.public_id;
  } else if (imageUrl) {
    const uploadResult = await cloudinary.uploader.upload(imageUrl, {
      folder: "menu_images",
    });
    finalImageUrl = uploadResult.secure_url;
    imagePublicId = uploadResult.public_id;
  }

  const item = await MenuItem.create({
    restaurant: req.params.id,
    name,
    price: numericPrice,
    category,
    veg: !!veg,
    description,
    imageUrl: finalImageUrl,
    imagePublicId,
  });

  // --- update cuisines array in restaurant ---
  if (category) {
    await Restaurant.findByIdAndUpdate(req.params.id, {
      $addToSet: { cuisines: category } 
    });
  }

  return sendResponse(res, { status: 201, message: "Menu item created", data: item });
});

// Update menu item
exports.update = asyncHandler(async (req, res) => {
  const item = await MenuItem.findById(req.params.itemId);
  if (!item) throw new AppError("Menu item not found", 404);

  if (req.file) {
    if (item.imagePublicId) await cloudinary.uploader.destroy(item.imagePublicId);
    const uploadResult = await streamUpload(req.file.buffer);
    req.body.imageUrl = uploadResult.secure_url;
    req.body.imagePublicId = uploadResult.public_id;
  } else if (req.body.imageUrl) {
    if (item.imagePublicId) await cloudinary.uploader.destroy(item.imagePublicId);
    const uploadResult = await cloudinary.uploader.upload(req.body.imageUrl, {
      folder: "menu_images",
    });
    req.body.imageUrl = uploadResult.secure_url;
    req.body.imagePublicId = uploadResult.public_id;
  }

  if (req.body.price) req.body.price = Number(req.body.price);

  const updatedItem = await MenuItem.findByIdAndUpdate(req.params.itemId, req.body, { new: true });

  return sendResponse(res, { message: "Menu item updated", data: updatedItem });
});

// Toggle availability
exports.toggleAvailability = asyncHandler(async (req, res) => {
  const item = await MenuItem.findById(req.params.itemId);
  if (!item) throw new AppError("Menu item not found", 404);

  item.available = !item.available;
  await item.save();

  return sendResponse(res, { message: `Menu item ${item.available ? "available" : "unavailable"}`, data: item });
});

// Delete menu item
exports.remove = asyncHandler(async (req, res) => {
  const deleted = await MenuItem.findByIdAndDelete(req.params.itemId);
  if (!deleted) throw new AppError("Menu item not found", 404);

  if (deleted.imagePublicId) await cloudinary.uploader.destroy(deleted.imagePublicId);

  return sendResponse(res, { message: "Menu item deleted" });
});
