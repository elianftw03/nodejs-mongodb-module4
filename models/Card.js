const mongoose = require("mongoose");

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, trim: true, default: "" },
    alt: { type: String, trim: true, default: "" },
  },
  { _id: false },
);

const addressSchema = new mongoose.Schema(
  {
    state: { type: String, trim: true, default: "" },
    country: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    street: { type: String, required: true, trim: true },
    houseNumber: { type: Number, required: true },
    zip: { type: Number, default: 0 },
  },
  { _id: false },
);

const cardSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  subtitle: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  web: { type: String, trim: true, default: "" },
  image: { type: imageSchema, default: () => ({}) },
  address: { type: addressSchema, required: true },
  bizNumber: { type: Number, required: true, unique: true },
  likes: { type: [mongoose.Schema.Types.ObjectId], default: [] },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User",
  },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Card", cardSchema);
