import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { AtSign, Mail, User } from 'lucide-react'

import Input from '../ui/Input'
import Button from '../ui/Button'
import Spinner from '../ui/Spinner'
import PasswordInput from './PasswordInput'

import { registerUser } from '../../services/authService'
import useAuth from '../../hooks/useAuth'
import getErrorMessage from '../../utils/getErrorMessage'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const usernamePattern = /^[a-zA-Z0-9_.-]+$/

const RegisterForm = () => {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validate = () => {
    const nextErrors = {}
    const firstName = formData.firstName.trim()
    const lastName = formData.lastName.trim()
    const username = formData.username.trim()
    const email = formData.email.trim()

    if (firstName.length < 2) {
      nextErrors.firstName = 'At least 2 characters.'
    } else if (firstName.length > 50) {
      nextErrors.firstName = 'Max 50 characters.'
    }

    if (lastName.length < 2) {
      nextErrors.lastName = 'At least 2 characters.'
    } else if (lastName.length > 50) {
      nextErrors.lastName = 'Max 50 characters.'
    }

    if (username.length < 3 || username.length > 20) {
      nextErrors.username = 'Username must be 3–20 characters.'
    } else if (!usernamePattern.test(username)) {
      nextErrors.username = 'Use letters, numbers, dots, underscores, or hyphens.'
    }

    if (!email) {
      nextErrors.email = 'Email is required.'
    } else if (!emailPattern.test(email)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (formData.password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.'
    }

    if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }

    setErrors(nextErrors)
    const firstError = Object.values(nextErrors)[0]
    if (firstError) {
      toast.error(firstError)
      return false
    }
    return true
  }

  const handleSubmit = async e => {
    e.preventDefault()

    if (!validate()) {
      return
    }

    setLoading(true)

    try {
      const response = await registerUser({
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        username: formData.username.trim().toLowerCase(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      })

      if (response?.token && response?.user) {
        login(response.token, response.user)
        toast.success('Account created! Welcome aboard.')
        navigate('/dashboard', { replace: true })
      } else {
        toast.success('Account created successfully! Please login.')
        navigate('/login')
      }
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          label="First Name"
          name="firstName"
          placeholder="John"
          autoComplete="given-name"
          value={formData.firstName}
          onChange={handleChange}
          error={errors.firstName}
          icon={<User size={16} />}
          wrapperClassName="mb-4 sm:mb-5"
          required
        />

        <Input
          label="Last Name"
          name="lastName"
          placeholder="Doe"
          autoComplete="family-name"
          value={formData.lastName}
          onChange={handleChange}
          error={errors.lastName}
          icon={<User size={16} />}
          wrapperClassName="mb-5"
          required
        />
      </div>

      <Input
        label="Username"
        name="username"
        placeholder="johndoe"
        autoComplete="username"
        value={formData.username}
        onChange={handleChange}
        error={errors.username}
        icon={<AtSign size={16} />}
        required
      />

      <Input
        label="Email Address"
        type="email"
        name="email"
        placeholder="you@example.com"
        autoComplete="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        icon={<Mail size={16} />}
        required
      />

      <PasswordInput
        label="Password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        error={errors.password}
        autoComplete="new-password"
        helperText="Minimum 8 characters"
        required
      />

      <PasswordInput
        label="Confirm Password"
        name="confirmPassword"
        value={formData.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
        autoComplete="new-password"
        required
      />

      <Button type="submit" size="lg" className="mt-2 w-full" disabled={loading}>
        {loading ? <Spinner /> : 'Create Account'}
      </Button>
    </form>
  )
}

export default RegisterForm
