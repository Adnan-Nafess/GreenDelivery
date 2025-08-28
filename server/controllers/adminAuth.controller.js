const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
const sendResponse = require("../utils/sendResponse");

exports.seed = asyncHandler(async (req, res) => {
  const { email, password, name } = req.body;
  const exists = await Admin.findOne({ email });
  if (exists) return sendResponse(res, { message: "Admin already exists" });
  const admin = await Admin.create({ email, password, name, role: "admin" });
  return sendResponse(res, { message: "Admin created", data: { _id: admin._id, email } });
});

exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin) throw new AppError("Invalid credentials", 400);
  const ok = await bcrypt.compare(password, admin.password);
  if (!ok) throw new AppError("Invalid credentials", 400);
  const token = jwt.sign({ userId: admin._id, role: "admin" }, process.env.JWT_SECRET, { expiresIn: "7d" });
  return sendResponse(res, { message: "Login success", data: { token, admin: { _id: admin._id, email: admin.email, name: admin.name } } });
});
