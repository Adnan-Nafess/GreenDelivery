const jwt = require("jsonwebtoken");
const Admin = require("../models/Admin");

module.exports = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    if (!token) return res.status(401).json({ message: "No token" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.userId);
    if (!admin || admin.role !== "admin") {
      return res.status(403).json({ message: "Forbidden: admin only" });
    }
    req.admin = admin;
    next();
  } catch (e) {
    res.status(401).json({ message: "Invalid token" });
  }
};
