import { Navigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const PublicRoute = ({ children }) => {
  const { token, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#f8fafc] text-slate-700">
        <div className="h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
        <p className="text-sm font-medium text-slate-500">Checking session...</p>
      </div>
    )
  }

  if (token) {
    return <Navigate to="/dashboard" replace />
  }

  return children
}

export default PublicRoute
