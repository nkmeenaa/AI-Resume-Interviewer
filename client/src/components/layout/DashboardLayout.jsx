import { NavLink } from 'react-router-dom'
import { LayoutDashboard, FileText, History, User } from 'lucide-react'
import DashboardNavbar from '../dashboard/DashboardNavbar'
import DashboardSidebar from '../dashboard/DashboardSidebar'

const mobileLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/resume', label: 'Resume', icon: FileText },
  { to: '/history', label: 'History', icon: History },
  { to: '/profile', label: 'Profile', icon: User },
]

const DashboardLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      <DashboardNavbar />

      <nav className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2.5 md:hidden">
        {mobileLinks.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            <Icon size={15} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="flex">
        <DashboardSidebar />

        <main className="flex-1 p-6 sm:p-8">{children}</main>
      </div>
    </div>
  )
}

export default DashboardLayout
