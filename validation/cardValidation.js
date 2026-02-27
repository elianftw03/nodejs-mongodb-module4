const Joi = require("joi");

const createCardSchema = Joi.object({
  title: Joi.string().min(2).max(256).required(),
  subtitle: Joi.string().min(2).max(256).required(),
  description: Joi.string().min(2).max(1024).required(),
  phone: Joi.string().min(7).max(20).required(),
  email: Joi.string().email().required(),
  web: Joi.string().allow("").max(1024),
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
});

const updateCardSchema = createCardSchema;

module.exports = { createCardSchema, updateCardSchema };
