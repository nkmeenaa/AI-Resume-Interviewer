const bcrypt = require('bcryptjs')
const validator = require('validator')
const generateToken = require('../../utils/generateToken')
const userRepository = require('../../repositories/userRepository')
const AppError = require('../../errors/AppError')

const registerUser = async userData => {
  const firstName = String(userData?.firstName || '').trim()
  const lastName = String(userData?.lastName || '').trim()
  const username = String(userData?.username || '')
    .trim()
    .toLowerCase()
  const email = String(userData?.email || '')
    .trim()
    .toLowerCase()
  const password = String(userData?.password || '')

  if (!firstName || !lastName || !username || !email || !password) {
    throw new AppError('All fields are required.', 400)
  }

  if (!validator.isEmail(email)) {
    throw new AppError('Invalid email address.', 400)
  }

  if (password.length < 8) {
    throw new AppError('Password must be at least 8 characters.', 400)
  }

  // Check Existing Email
  const existingEmail = await userRepository.findUserByEmail(email)
  if (existingEmail) {
    throw new AppError('An account with this email already exists.', 409)
  }

  // Check Existing Username
  const existingUsername = await userRepository.findUserByUsername(username)
  if (existingUsername) {
    throw new AppError('This username is already taken.', 409)
  }

  // Hash Password
  const hashedPassword = await bcrypt.hash(password, 10)

  // Create User
  const user = await userRepository.createUser({
    firstName,
    lastName,
    username,
    email,
    password: hashedPassword,
    lastLogin: new Date(),
  })

  const token = generateToken(user._id)

  return {
    token,
    user,
  }
}

const loginUser = async ({ email, password }) => {
  const normalizedEmail = String(email || '')
    .trim()
    .toLowerCase()
  const rawPassword = String(password || '')

  if (!normalizedEmail || !rawPassword) {
    throw new AppError('Email and password are required.', 400)
  }

  if (!validator.isEmail(normalizedEmail)) {
    throw new AppError('Invalid email address.', 400)
  }

  // Find User
  const user = await userRepository.findUserByEmail(normalizedEmail)
  if (!user) {
    throw new AppError('Invalid email or password.', 401)
  }

  // Compare Password
  const isMatch = await bcrypt.compare(rawPassword, user.password)
  if (!isMatch) {
    throw new AppError('Invalid email or password.', 401)
  }

  // Track last login timestamp
  user.lastLogin = new Date()
  await user.save({ validateBeforeSave: false })

  // Generate JWT
  const token = generateToken(user._id)

  return {
    token,
    user,
  }
}

module.exports = {
  registerUser,
  loginUser,
}
