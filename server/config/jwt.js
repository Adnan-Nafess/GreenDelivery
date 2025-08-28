const jwt = require("jsonwebtoken");

module.exports = {
  generateToken: (userId) => {
    if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET not set");
    return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
  }
};
