module.exports = (res, { status = 200, success = true, message = "OK", data = null, meta = null }) => {
  const payload = { success, message };
  if (data !== null) payload.data = data;
  if (meta !== null) payload.meta = meta;
  return res.status(status).json(payload);
};
