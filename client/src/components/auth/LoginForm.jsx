import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-hot-toast'
import { Mail } from 'lucide-react'

import Input from '../ui/Input'
import Button from '../ui/Button'
import Spinner from '../ui/Spinner'
import PasswordInput from './PasswordInput'

import { loginUser } from '../../services/authService'
import useAuth from '../../hooks/useAuth'
import getErrorMessage from '../../utils/getErrorMessage'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const LoginForm = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()

  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })

  const redirectTo = location.state?.from?.pathname || '/dashboard'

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
    const trimmedEmail = formData.email.trim()

    if (!trimmedEmail) {
      nextErrors.email = 'Email is required.'
    } else if (!emailPattern.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.'
    }

    if (!formData.password) {
      nextErrors.password = 'Password is required.'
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
      const response = await loginUser({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      })

      if (!response?.token) {
        throw new Error('Authentication token missing from server response.')
      }

      login(response.token, response.user)
      toast.success('Login successful!')
      navigate(redirectTo, { replace: true })
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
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
        autoComplete="current-password"
        required
      />

      <Button type="submit" size="lg" className="mt-2 w-full" disabled={loading}>
        {loading ? <Spinner /> : 'Sign In'}
      </Button>
    </form>
  )
}

export default LoginForm
