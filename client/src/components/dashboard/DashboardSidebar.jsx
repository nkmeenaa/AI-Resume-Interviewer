import { LayoutDashboard, FileText, History, User } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const DashboardSidebar = () => {
  return (
    <aside className="sticky top-16 hidden h-[calc(100vh-64px)] w-64 shrink-0 overflow-y-auto border-r border-slate-200/80 bg-white md:block">
      <div className="space-y-2 p-5">
        <SidebarItem to="/dashboard" icon={<LayoutDashboard size={20} />} text="Dashboard" />
        <SidebarItem to="/resume" icon={<FileText size={20} />} text="Resume" />
        <SidebarItem to="/history" icon={<History size={20} />} text="History" />
        <SidebarItem to="/profile" icon={<User size={20} />} text="Profile" />
      </div>
    </aside>
  )
}

const SidebarItem = ({ icon, text, to }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
          isActive
            ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/20'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }`
      }
    >
      {icon}
      <span>{text}</span>
    </NavLink>
  )
}

export default DashboardSidebar
