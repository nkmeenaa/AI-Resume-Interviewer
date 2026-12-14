const AppError = require('../../errors/AppError')
const userRepository = require('../../repositories/userRepository')

const updateProfile = async (userId, profileData) => {
  const { firstName, lastName, email } = profileData

  const existingUser = await userRepository.findExistingUserByEmail(email, userId)

  if (existingUser) {
    throw new AppError('Email is already in use.', 409)
  }

  const updateFields = { email }
  if (firstName) updateFields.firstName = firstName
  if (lastName) updateFields.lastName = lastName

  const updatedUser = await userRepository.updateUserById(userId, updateFields)

  if (!updatedUser) {
    throw new AppError('User not found.', 404)
  }

  const fullName = [updatedUser.firstName, updatedUser.lastName].filter(Boolean).join(' ').trim()

  return {
    _id: updatedUser._id,
    firstName: updatedUser.firstName || '',
    lastName: updatedUser.lastName || '',
    username: updatedUser.username || '',
    name: fullName || updatedUser.username || '',
    email: updatedUser.email,
    createdAt: updatedUser.createdAt,
  }
}

module.exports = updateProfile
