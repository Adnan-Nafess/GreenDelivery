const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");
const AppError = require("../utils/AppError");

module.exports = async (req, res, next) => {
  try {
    const header = req.header("Authorization");
    if (!header || !header.startsWith("Bearer "))
      throw new AppError("No token provided", 401);

    const token = header.split(" ")[1];
    if (!process.env.JWT_SECRET) throw new AppError("JWT secret missing", 500);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.userId).lean();
    if (!admin || admin.role !== "admin") throw new AppError("Forbidden", 403);

    req.admin = admin;
    next();
  } catch (err) {
    if (err.name === "TokenExpiredError") return next(new AppError("Token expired", 401));
    if (err.name === "JsonWebTokenError") return next(new AppError("Invalid token", 401));
    next(err);
  }
};
