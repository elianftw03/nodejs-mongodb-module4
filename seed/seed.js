const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Card = require("../models/Card");

dotenv.config();

const mongoUri = process.env.MONGO_ATLAS_URI || process.env.MONGO_LOCAL_URI;

const ensureUser = async (data) => {
  const email = data.email.toLowerCase();
  let user = await User.findOne({ email });
  if (user) return user;

  const hashed = await bcrypt.hash(data.password, 10);

  user = new User({
    ...data,
    email,
    password: hashed,
  });

  await user.save();
  return user;
};

const generateBizNumber = async () => {
  while (true) {
    const num = Math.floor(100000 + Math.random() * 900000);
    const exists = await Card.findOne({ bizNumber: num });
    if (!exists) return num;
  }
};

const ensureCard = async (data) => {
  const existing = await Card.findOne({
    title: data.title,
    user_id: data.user_id,
  });
  if (existing) return existing;

  const card = new Card(data);
  await card.save();
  return card;
};

const run = async () => {
  await mongoose.connect(mongoUri);
  console.log("Connected for seeding");

  const regular = await ensureUser({
    name: { first: "Regular", middle: "", last: "User" },
    phone: "0501111111",
    email: "regular@test.com",
    password: "123456",
    image: { url: "", alt: "" },
    address: {
      state: "",
      country: "Israel",
      city: "Beer Sheva",
      street: "Main",
      houseNumber: 1,
      zip: 0,
    },
    isBusiness: false,
    isAdmin: false,
  });

  const business = await ensureUser({
    name: { first: "Business", middle: "", last: "User" },
    phone: "0502222222",
    email: "business@test.com",
    password: "123456",
    image: { url: "", alt: "" },
    address: {
      state: "",
      country: "Israel",
      city: "Beer Sheva",
      street: "Main",
      houseNumber: 2,
      zip: 0,
    },
    isBusiness: true,
    isAdmin: false,
  });

  const admin = await ensureUser({
    name: { first: "Admin", middle: "", last: "User" },
    phone: "0503333333",
    email: "admin@test.com",
    password: "123456",
    image: { url: "", alt: "" },
    address: {
      state: "",
      country: "Israel",
      city: "Beer Sheva",
      street: "Main",
      houseNumber: 3,
      zip: 0,
    },
    isBusiness: false,
    isAdmin: true,
  });

  const card1 = await ensureCard({
    title: "Paws & Play",
    subtitle: "Pet toys that move",
    description: "Fun motion toys for bored pets",
    phone: "0504444444",
    email: "biz1@test.com",
    web: "https://example.com",
    image: { url: "", alt: "" },
    address: {
      state: "",
      country: "Israel",
      city: "Beer Sheva",
      street: "Main",
      houseNumber: 10,
      zip: 0,
    },
    bizNumber: await generateBizNumber(),
    likes: [],
    user_id: business._id,
  });

  const card2 = await ensureCard({
    title: "QuickFix",
    subtitle: "Fast home services",
    description: "Repairs, maintenance, quick response",
    phone: "0505555555",
    email: "biz2@test.com",
    web: "https://example.com",
    image: { url: "", alt: "" },
    address: {
      state: "",
      country: "Israel",
      city: "Beer Sheva",
      street: "Main",
      houseNumber: 11,
      zip: 0,
    },
    bizNumber: await generateBizNumber(),
    likes: [],
    user_id: business._id,
  });

  const card3 = await ensureCard({
    title: "GlowRoom",
    subtitle: "Room decor",
    description: "LED vibes and cozy setup products",
    phone: "0506666666",
    email: "biz3@test.com",
    web: "https://example.com",
    image: { url: "", alt: "" },
    address: {
      state: "",
      country: "Israel",
      city: "Beer Sheva",
      street: "Main",
      houseNumber: 12,
      zip: 0,
    },
    bizNumber: await generateBizNumber(),
    likes: [],
    user_id: business._id,
  });

  console.log("Seed done:", {
    regular: regular.email,
    business: business.email,
    admin: admin.email,
    cards: [card1.title, card2.title, card3.title],
  });

  await mongoose.disconnect();
};

run().catch(async (err) => {
  console.error(err);
  try {
    await mongoose.disconnect();
  } catch {}
  process.exit(1);
});
