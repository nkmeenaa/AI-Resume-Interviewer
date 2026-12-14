const bcrypt = require('bcryptjs')
const AppError = require('../../errors/AppError')
const userRepository = require('../../repositories/userRepository')

const changePassword = async (userId, { currentPassword, newPassword }) => {
  const user = await userRepository.findUserByIdWithPassword(userId)

  if (!user) {
    throw new AppError('User not found.', 404)
  }

  const isMatch = await bcrypt.compare(currentPassword, user.password)
  if (!isMatch) {
    throw new AppError('Current password is incorrect.', 400)
  }

  const isSameAsCurrent = await bcrypt.compare(newPassword, user.password)
  if (isSameAsCurrent) {
    throw new AppError('New password must be different from your current password.', 400)
  }

  const hashedPassword = await bcrypt.hash(newPassword, 10)
  await userRepository.updateUserById(userId, { password: hashedPassword })

  return true
}

module.exports = changePassword
