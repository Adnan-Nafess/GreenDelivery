const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");

// Example route: get current logged-in user info
router.get("/me", auth, (req, res) => {
  res.json({ success: true, user: req.user });
});

// Example route: update user info (like adding name/email later)
router.put("/update", auth, async (req, res) => {
  try {
    const { name, email } = req.body;

    if (name) req.user.name = name;
    if (email) req.user.email = email;

    await req.user.save();
    res.json({ success: true, user: req.user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
