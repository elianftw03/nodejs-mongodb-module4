const mongoose = require("mongoose");

const nameSchema = new mongoose.Schema(
  {
    first: { type: String, required: true, trim: true },
    middle: { type: String, trim: true, default: "" },
    last: { type: String, required: true, trim: true },
  },
  { _id: false },
);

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

const userSchema = new mongoose.Schema({
  name: { type: nameSchema, required: true },
  phone: { type: String, required: true, trim: true },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    unique: true,
  },
  password: { type: String, required: true },
  image: { type: imageSchema, default: () => ({}) },
  address: { type: addressSchema, required: true },
  isAdmin: { type: Boolean, default: false },
  isBusiness: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("User", userSchema);
