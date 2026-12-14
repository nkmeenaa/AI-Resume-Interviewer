const express = require('express')
const router = express.Router()

const authController = require('../controllers/authController')
const { protect } = require('../middlewares/authMiddleware')
const {
  registerSchema,
  loginSchema,
  validateBody,
} = require('../validators/authValidator')

router.post('/register', validateBody(registerSchema), authController.register)

router.post('/login', validateBody(loginSchema), authController.login)

router.get('/profile', protect, authController.profile)

module.exports = router
