module.exports = (req, res, next) => {
  if (req.user.isAdmin) return next();
  if (req.user._id === req.params.id) return next();
  return res.status(403).json({ error: "Not authorized" });
};
