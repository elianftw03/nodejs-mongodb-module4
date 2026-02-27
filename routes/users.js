const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const auth = require("../middleware/auth");
const admin = require("../middleware/admin");
const selfOrAdmin = require("../middleware/selfOrAdmin");
const selfOnly = require("../middleware/selfOnly");
const { registerSchema, loginSchema } = require("../validation/userValidation");

const router = express.Router();

router.post("/", async (req, res, next) => {
  try {
    const { error, value } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const existing = await User.findOne({ email: value.email.toLowerCase() });
    if (existing)
      return res.status(409).json({ error: "Email already in use" });

    const hashed = await bcrypt.hash(value.password, 10);

    const user = new User({
      ...value,
      email: value.email.toLowerCase(),
      password: hashed,
      isAdmin: false,
    });

    await user.save();

    res.status(201).json({
      _id: user._id,
      email: user.email,
      isBusiness: user.isBusiness,
      isAdmin: user.isAdmin,
      createdAt: user.createdAt,
    });
  } catch (err) {
    next(err);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const { error, value } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const user = await User.findOne({ email: value.email.toLowerCase() });
    if (!user)
      return res.status(401).json({ error: "Invalid email or password" });

    const ok = await bcrypt.compare(value.password, user.password);
    if (!ok)
      return res.status(401).json({ error: "Invalid email or password" });

    const token = jwt.sign(
      {
        _id: user._id.toString(),
        isBusiness: user.isBusiness,
        isAdmin: user.isAdmin,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.json({ token });
  } catch (err) {
    next(err);
  }
});

router.get("/", auth, admin, async (req, res, next) => {
  try {
    const users = await User.find().select("-password");
    res.json(users);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", auth, selfOrAdmin, async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    next(err);
  }
});

router.put("/:id", auth, selfOnly, async (req, res, next) => {
  try {
    const { error, value } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const existing = await User.findOne({
      email: value.email.toLowerCase(),
      _id: { $ne: req.params.id },
    });
    if (existing)
      return res.status(409).json({ error: "Email already in use" });

    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    const hashed = await bcrypt.hash(value.password, 10);

    user.name = value.name;
    user.phone = value.phone;
    user.email = value.email.toLowerCase();
    user.password = hashed;
    user.image = value.image || user.image;
    user.address = value.address;

    await user.save();

    const clean = user.toObject();
    delete clean.password;

    res.json(clean);
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", auth, selfOnly, async (req, res, next) => {
  try {
    if (typeof req.body.isBusiness !== "boolean")
      return res.status(400).json({ error: "isBusiness must be boolean" });

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isBusiness: req.body.isBusiness },
      { new: true },
    ).select("-password");

    if (!user) return res.status(404).json({ error: "User not found" });

    res.json(user);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", auth, selfOrAdmin, async (req, res, next) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id).select(
      "-password",
    );
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ message: "User deleted" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
