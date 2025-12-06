module.exports.notFoundHandler = (q, r) =>
  r.status(404).json({ error: "Route not found" });
module.exports.errorHandler = (e, req, res, n) =>
  res.status(500).json({ error: e.message });
