import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  timeout: 45000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Automatically attach JWT
api.interceptors.request.use(
  config => {
    const token = localStorage.getItem('token')

    if (token && token !== 'undefined' && token !== 'null') {
      config.headers.Authorization = `Bearer ${token}`
    }

    return config
  },
  error => Promise.reject(error)
)

// Handle expired/invalid tokens on protected endpoints
api.interceptors.response.use(
  response => response,
  error => {
    const status = error?.response?.status
    const requestUrl = error?.config?.url || ''
    const isAuthCredentialRequest =
      requestUrl.includes('/auth/login') || requestUrl.includes('/auth/register')

    if (status === 401 && !isAuthCredentialRequest) {
      window.dispatchEvent(new Event('auth:unauthorized'))
    }

    return Promise.reject(error)
  }
)

export default api
