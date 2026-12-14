import { Link } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const NotFound = () => {
  const { token } = useAuth()

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-6">
      <div className="text-center text-slate-900">
        <h1 className="text-7xl font-bold tracking-tight text-blue-600">404</h1>

        <p className="mt-4 text-slate-600">The page you&apos;re looking for doesn&apos;t exist.</p>

        <Link
          to={token ? '/dashboard' : '/'}
          className="mt-8 inline-block rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          {token ? 'Back to Dashboard' : 'Back to Home'}
        </Link>
      </div>
    </div>
  )
}

export default NotFound
