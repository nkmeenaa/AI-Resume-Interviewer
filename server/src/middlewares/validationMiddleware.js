const mongoose = require('mongoose')
const AppError = require('../errors/AppError')

const validateObjectId = paramName => {
  return (req, res, next) => {
    const id = req.params[paramName]

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return next(new AppError(`Invalid ${paramName}.`, 400))
    }

    next()
  }
}

const validateAnswer = (req, res, next) => {
  const { questionIndex, answer } = req.body

  if (questionIndex === undefined || questionIndex === null) {
    return next(new AppError('Question index is required.', 400))
  }

  if (!Number.isInteger(questionIndex) || questionIndex < 0) {
    return next(new AppError('Question index must be a valid non-negative integer.', 400))
  }

  if (typeof answer !== 'string' || !answer.trim()) {
    return next(new AppError('Answer is required.', 400))
  }

  req.body.answer = answer.trim()

  next()
}

const validateProfileUpdate = (req, res, next) => {
  let { firstName, lastName, name, email } = req.body

  if ((!firstName || !lastName) && typeof name === 'string' && name.trim()) {
    const parts = name.trim().split(/\s+/)
    firstName = firstName || parts[0]
    lastName = lastName || parts.slice(1).join(' ')
  }

  if (typeof firstName !== 'string' || !firstName.trim()) {
    return next(new AppError('First name is required.', 400))
  }

  if (firstName.trim().length < 2 || firstName.trim().length > 50) {
    return next(new AppError('First name must be between 2 and 50 characters.', 400))
  }

  if (typeof lastName !== 'string' || !lastName.trim()) {
    return next(new AppError('Last name is required.', 400))
  }

  if (lastName.trim().length < 2 || lastName.trim().length > 50) {
    return next(new AppError('Last name must be between 2 and 50 characters.', 400))
  }

  if (typeof email !== 'string' || !email.trim()) {
    return next(new AppError('Email is required.', 400))
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailRegex.test(email.trim())) {
    return next(new AppError('Please provide a valid email address.', 400))
  }

  req.body.firstName = firstName.trim()
  req.body.lastName = lastName.trim()
  req.body.email = email.trim().toLowerCase()

  next()
}

const validateChangePassword = (req, res, next) => {
  const { currentPassword, newPassword, confirmPassword } = req.body || {}

  if (typeof currentPassword !== 'string' || !currentPassword) {
    return next(new AppError('Current password is required.', 400))
  }

  if (typeof newPassword !== 'string' || newPassword.length < 8) {
    return next(new AppError('New password must be at least 8 characters long.', 400))
  }

  if (newPassword.length > 128) {
    return next(new AppError('New password cannot exceed 128 characters.', 400))
  }

  if (confirmPassword !== undefined && confirmPassword !== newPassword) {
    return next(new AppError('New passwords do not match.', 400))
  }

  next()
}

module.exports = {
  validateObjectId,
  validateAnswer,
  validateProfileUpdate,
  validateChangePassword,
}
