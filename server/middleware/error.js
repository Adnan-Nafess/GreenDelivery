const sendResponse = require("../utils/sendResponse");

module.exports = (err, req, res, _next) => {
  console.error("❌", err);
  const status = err.statusCode || 500;
  const message = err.message || "Server Error";
  return sendResponse(res, { status, success: false, message, data: null, meta: err.meta || null });
};
