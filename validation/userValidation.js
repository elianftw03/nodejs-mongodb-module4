const Joi = require("joi");

const registerSchema = Joi.object({
  name: Joi.object({
    first: Joi.string().min(2).max(256).required(),
    middle: Joi.string().allow("").max(256),
    last: Joi.string().min(2).max(256).required(),
  }).required(),
  phone: Joi.string().min(7).max(20).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(1024).required(),
  image: Joi.object({
    url: Joi.string().allow("").max(1024),
    alt: Joi.string().allow("").max(256),
  }),
  address: Joi.object({
    state: Joi.string().allow("").max(256),
    country: Joi.string().min(2).max(256).required(),
    city: Joi.string().min(2).max(256).required(),
    street: Joi.string().min(2).max(256).required(),
    houseNumber: Joi.number().required(),
    zip: Joi.number().allow(0),
  }).required(),
  isBusiness: Joi.boolean(),
  isAdmin: Joi.boolean(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).max(1024).required(),
});

module.exports = { registerSchema, loginSchema };
