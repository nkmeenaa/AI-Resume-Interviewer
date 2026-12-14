import { useState } from 'react'
import toast from 'react-hot-toast'
import { KeyRound, Loader2 } from 'lucide-react'

import PasswordInput from '../auth/PasswordInput'
import { changePassword } from '../../services/profileService'

const ChangePassword = ({ onSuccess }) => {
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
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

    if (!formData.currentPassword) {
      nextErrors.currentPassword = 'Current password is required.'
    }

    if (formData.newPassword.length < 8) {
      nextErrors.newPassword = 'New password must be at least 8 characters.'
    } else if (formData.newPassword === formData.currentPassword) {
      nextErrors.newPassword = 'New password must be different from current password.'
    }

    if (formData.confirmPassword !== formData.newPassword) {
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

    if (!validate()) return

    try {
      setLoading(true)
      const response = await changePassword(formData)
      toast.success(response?.message || 'Password changed successfully!')
      setFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      })
      setErrors({})
      if (onSuccess) onSuccess()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="border-t border-slate-200 pt-7">
      <div className="mb-5 flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <KeyRound size={18} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-900">Change Password</h3>
          <p className="text-xs text-slate-500">Update your password to keep your account secure.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <PasswordInput
          label="Current Password"
          name="currentPassword"
          value={formData.currentPassword}
          onChange={handleChange}
          error={errors.currentPassword}
          autoComplete="current-password"
          wrapperClassName="mb-4"
          required
        />

        <PasswordInput
          label="New Password"
          name="newPassword"
          value={formData.newPassword}
          onChange={handleChange}
          error={errors.newPassword}
          autoComplete="new-password"
          helperText="Minimum 8 characters"
          wrapperClassName="mb-4"
          required
        />

        <PasswordInput
          label="Confirm New Password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          autoComplete="new-password"
          wrapperClassName="mb-5"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Updating Password...
            </>
          ) : (
            'Update Password'
          )}
        </button>
      </form>
    </div>
  )
}

export default ChangePassword
