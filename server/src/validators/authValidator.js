const Joi = require('joi')
const AppError = require('../errors/AppError')

const registerSchema = Joi.object({
  firstName: Joi.string().trim().min(2).max(50).required().messages({
    'string.empty': 'First name is required.',
    'string.min': 'First name must be at least 2 characters.',
    'string.max': 'First name cannot exceed 50 characters.',
    'any.required': 'First name is required.',
  }),
  lastName: Joi.string().trim().min(2).max(50).required().messages({
    'string.empty': 'Last name is required.',
    'string.min': 'Last name must be at least 2 characters.',
    'string.max': 'Last name cannot exceed 50 characters.',
    'any.required': 'Last name is required.',
  }),
  username: Joi.string()
    .trim()
    .lowercase()
    .min(3)
    .max(20)
    .pattern(/^[a-z0-9_.-]+$/)
    .required()
    .messages({
      'string.empty': 'Username is required.',
      'string.min': 'Username must be at least 3 characters.',
      'string.max': 'Username cannot exceed 20 characters.',
      'string.pattern.base': 'Username can only contain letters, numbers, dots, underscores, or hyphens.',
      'any.required': 'Username is required.',
    }),
  email: Joi.string().trim().lowercase().email().required().messages({
    'string.empty': 'Email is required.',
    'string.email': 'Please enter a valid email address.',
    'any.required': 'Email is required.',
  }),
  password: Joi.string().min(8).max(128).required().messages({
    'string.empty': 'Password is required.',
    'string.min': 'Password must be at least 8 characters.',
    'string.max': 'Password cannot exceed 128 characters.',
    'any.required': 'Password is required.',
  }),
})

const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().email().required().messages({
    'string.empty': 'Email is required.',
    'string.email': 'Please enter a valid email address.',
    'any.required': 'Email is required.',
  }),
  password: Joi.string().required().messages({
    'string.empty': 'Password is required.',
    'any.required': 'Password is required.',
  }),
})

const validateBody = schema => (req, res, next) => {
  const { error, value } = schema.validate(req.body || {}, {
    abortEarly: true,
    stripUnknown: true,
  })

  if (error) {
    return next(new AppError(error.details[0].message, 400))
  }

  req.body = value
  next()
}

module.exports = {
  registerSchema,
  loginSchema,
  validateBody,
}
