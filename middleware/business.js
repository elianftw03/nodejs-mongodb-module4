module.exports = (req, res, next) => {
  if (!req.user?.isBusiness)
    return res.status(403).json({ error: "Business only" });
  next();
};
