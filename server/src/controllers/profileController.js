const asyncHandler = require('../utils/asyncHandler')
const profileService = require('../services/profile/profileService')

const getProfile = asyncHandler(async (req, res) => {
  const profile = await profileService.getProfile(req.user._id)

  res.status(200).json({
    success: true,
    data: profile,
  })
})

const updateProfile = asyncHandler(async (req, res) => {
  const user = await profileService.updateProfile(req.user._id, req.body)

  res.status(200).json({
    success: true,
    message: 'Profile updated successfully.',
    data: user,
  })
})

const changePassword = asyncHandler(async (req, res) => {
  await profileService.changePassword(req.user._id, req.body)

  res.status(200).json({
    success: true,
    message: 'Password changed successfully.',
  })
})

module.exports = {
  getProfile,
  updateProfile,
  changePassword,
}
