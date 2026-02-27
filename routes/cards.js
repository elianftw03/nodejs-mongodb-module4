const express = require("express");
const Card = require("../models/Card");
const auth = require("../middleware/auth");
const business = require("../middleware/business");
const generateBizNumber = require("../services/bizNumber");
const { createCardSchema } = require("../validation/cardValidation");

const router = express.Router();

router.get("/my-cards", auth, async (req, res, next) => {
  try {
    const cards = await Card.find({ user_id: req.user._id });
    res.json(cards);
  } catch (err) {
    next(err);
  }
});

router.get("/", async (req, res, next) => {
  try {
    const cards = await Card.find();
    res.json(cards);
  } catch (err) {
    next(err);
  }
});

router.post("/", auth, business, async (req, res, next) => {
  try {
    const { error, value } = createCardSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const bizNumber = await generateBizNumber();

    const card = new Card({
      ...value,
      email: value.email.toLowerCase(),
      bizNumber,
      user_id: req.user._id,
      likes: [],
    });

    await card.save();
    res.status(201).json(card);
  } catch (err) {
    next(err);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).json({ error: "Card not found" });
    res.json(card);
  } catch (err) {
    next(err);
  }
});

router.put("/:id", auth, async (req, res, next) => {
  try {
    const { error, value } = createCardSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).json({ error: "Card not found" });

    if (card.user_id.toString() !== req.user._id)
      return res.status(403).json({ error: "Not your card" });

    const updated = { ...value, email: value.email.toLowerCase() };

    Object.assign(card, updated);
    await card.save();

    res.json(card);
  } catch (err) {
    next(err);
  }
});

router.patch("/:id", auth, async (req, res, next) => {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).json({ error: "Card not found" });

    const userId = req.user._id;

    const index = card.likes.findIndex((id) => id.toString() === userId);

    if (index === -1) card.likes.push(userId);
    else card.likes.splice(index, 1);

    await card.save();
    res.json(card);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", auth, async (req, res, next) => {
  try {
    const card = await Card.findById(req.params.id);
    if (!card) return res.status(404).json({ error: "Card not found" });

    if (card.user_id.toString() !== req.user._id && !req.user.isAdmin)
      return res.status(403).json({ error: "Not authorized" });

    await card.deleteOne();
    res.json({ message: "Card deleted" });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
