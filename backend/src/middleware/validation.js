const Joi = require('joi');

const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      error: 'Validation failed',
      details: error.details.map((d) => d.message),
    });
  }
  next();
};

const schemas = {
  register: Joi.object({
    email: Joi.string().email().lowercase().required(),
    password: Joi.string()
      .min(8)
      .pattern(/[A-Z]/)
      .pattern(/[a-z]/)
      .pattern(/[0-9]/)
      .pattern(/[^A-Za-z0-9]/)
      .message('Password must be at least 8 characters with uppercase, lowercase, number, and special character')
      .required(),
    businessName: Joi.string().max(100).required(),
    defaultCurrency: Joi.string().valid('KES', 'USD', 'UGX', 'TZS', 'GHS', 'NGN').default('KES'),
  }),
  login: Joi.object({
    email: Joi.string().email().lowercase().required(),
    password: Joi.string().required(),
  }),
  createReceipt: Joi.object({
    clientName: Joi.string().max(100).required(),
    clientPhone: Joi.string().pattern(/^(\+254|254|0)?[17]\d{8}$/).required(),
    items: Joi.array().items(
      Joi.object({
        description: Joi.string().max(200).required(),
        quantity: Joi.number().integer().min(1).max(1000).required(),
        price: Joi.number().precision(2).positive().max(1000000).required(),
      })
    ).min(1).max(50).required(),
    termsAndNotes: Joi.string().max(1000).allow('').optional(),
  }),
  updateProfile: Joi.object({
    businessName: Joi.string().max(100).optional(),
    defaultCurrency: Joi.string().valid('KES', 'USD', 'UGX', 'TZS', 'GHS', 'NGN').optional(),
    contactEmail: Joi.string().email().optional(),
  }),
  refresh: Joi.object({
    refreshToken: Joi.string().required(),
  }),
};

module.exports = { validate, schemas };