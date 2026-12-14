const jwt = require('jsonwebtoken')
const asyncHandler = require('../utils/asyncHandler')
const AppError = require('../errors/AppError')
const userRepository = require('../repositories/userRepository')

const protect = asyncHandler(async (req, res, next) => {
  let token

  const authHeader = req.headers.authorization
  if (authHeader && authHeader.toLowerCase().startsWith('bearer ')) {
    token = authHeader.slice(7).trim()
  }

  if (!token) {
    throw new AppError('Not authorized. Please log in to continue.', 401)
  }

  let decoded
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET)
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      throw new AppError('Your session has expired. Please log in again.', 401)
    }
    throw new AppError('Invalid authentication token. Please log in again.', 401)
  }

  const user = await userRepository.findUserById(decoded.id)

  if (!user) {
    throw new AppError('User account no longer exists.', 401)
  }

  req.user = user

  next()
})

module.exports = {
  protect,
}
