import { Bell, LogOut, UserCircle } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'

const DashboardNavbar = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/90 px-6 backdrop-blur-md sm:px-8">
      <Link to="/" className="flex items-center gap-2.5 text-slate-900">
        <img src="/prepveda-mark.png" alt="" className="h-12 w-12 rounded-lg object-contain" />
        <span className="text-xl font-bold tracking-tight">
          Prep<span className="text-blue-600">VedaAI</span>
        </span>
      </Link>

      <div className="flex items-center gap-4 sm:gap-6">
        <Bell className="hidden cursor-pointer text-slate-400 transition hover:text-slate-700 sm:block" />

        <div className="flex items-center gap-3">
          <UserCircle size={34} className="text-slate-500" />

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-slate-900">
              {user?.firstName || user?.username || 'User'}
            </p>

            <p className="text-xs text-slate-500">{user?.email}</p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-sm font-semibold text-rose-600 transition hover:bg-rose-600 hover:text-white"
        >
          <LogOut size={16} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  )
}

export default DashboardNavbar
