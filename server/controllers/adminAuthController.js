// const Admin = require("../models/Admin");
// const jwt = require("jsonwebtoken");

// // Seed helper (optional): create first admin if not exists
// exports.seedAdmin = async (req, res) => {
//   try {
//     const { email, password, name } = req.body;
//     const exists = await Admin.findOne({ email });
//     if (exists) return res.json({ success: true, message: "Admin already exists" });
//     const admin = await Admin.create({ email, password, name });
//     res.json({ success: true, admin });
//   } catch (e) { res.status(500).json({ success: false, message: e.message }); }
// };

// exports.login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const admin = await Admin.findOne({ email });
//     if (!admin) return res.status(400).json({ success: false, message: "Invalid credentials" });
//     const ok = await admin.comparePassword(password);
//     if (!ok) return res.status(400).json({ success: false, message: "Invalid credentials" });

//     const token = jwt.sign({ userId: admin._id, role: "admin" }, process.env.JWT_SECRET, { expiresIn: "7d" });
//     res.json({ success: true, token, admin: { _id: admin._id, email: admin.email, name: admin.name } });
//   } catch (e) { res.status(500).json({ success: false, message: e.message }); }
// };
