import { useCallback, useEffect, useState } from 'react'
import { AuthContext } from './authContextValue'
import { getProfile } from '../services/authService'

const getStoredToken = () => {
  try {
    const raw = localStorage.getItem('token')
    if (!raw || raw === 'undefined' || raw === 'null') {
      return null
    }
    return raw
  } catch {
    return null
  }
}

const getStoredUser = () => {
  try {
    const raw = localStorage.getItem('user')
    if (!raw || raw === 'undefined' || raw === 'null') {
      return null
    }
    return JSON.parse(raw)
  } catch {
    localStorage.removeItem('user')
    return null
  }
}

const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(getStoredToken)
  const [user, setUser] = useState(getStoredUser)
  const [loading, setLoading] = useState(() => Boolean(getStoredToken()))

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    setUser(null)
  }, [])

  const login = useCallback((jwtToken, userData) => {
    if (!jwtToken || typeof jwtToken !== 'string') {
      return
    }

    localStorage.setItem('token', jwtToken)
    if (userData) {
      localStorage.setItem('user', JSON.stringify(userData))
    } else {
      localStorage.removeItem('user')
    }

    setToken(jwtToken)
    setUser(userData || null)
    setLoading(false)
  }, [])

  const loadUser = useCallback(async () => {
    try {
      const response = await getProfile()
      const profileData = response?.data || null

      if (profileData) {
        setUser(profileData)
        localStorage.setItem('user', JSON.stringify(profileData))
      }
    } catch (error) {
      const status = error?.response?.status
      if (status === 401 || status === 403 || !getStoredUser()) {
        logout()
      }
    } finally {
      setLoading(false)
    }
  }, [logout])

  useEffect(() => {
    if (token) {
      loadUser()
    } else {
      setLoading(false)
    }
  }, [token, loadUser])

  useEffect(() => {
    const handleUnauthorized = () => {
      logout()
    }

    window.addEventListener('auth:unauthorized', handleUnauthorized)
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized)
  }, [logout])

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        isAuthenticated: Boolean(token),
        login,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
