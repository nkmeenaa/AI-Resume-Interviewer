import { Navigate } from 'react-router-dom'

export default function AppRoutesFallback() {
  return <Navigate to="/" replace />
}
