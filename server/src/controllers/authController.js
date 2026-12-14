const authService = require('../services/auth/authService')
const asyncHandler = require('../utils/asyncHandler')

const formatUser = user => ({
  id: user._id,
  _id: user._id,
  firstName: user.firstName,
  lastName: user.lastName,
  username: user.username,
  email: user.email,
  role: user.role,
  createdAt: user.createdAt,
})

const register = asyncHandler(async (req, res) => {
  const { token, user } = await authService.registerUser(req.body)
  const formattedUser = formatUser(user)

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    token,
    user: formattedUser,
    data: formattedUser,
  })
})

const login = asyncHandler(async (req, res) => {
  const { token, user } = await authService.loginUser(req.body)

  res.status(200).json({
    success: true,
    message: 'Login successful',
    token,
    user: formatUser(user),
  })
})

const profile = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    data: formatUser(req.user),
  })
})

module.exports = {
  register,
  login,
  profile,
}
