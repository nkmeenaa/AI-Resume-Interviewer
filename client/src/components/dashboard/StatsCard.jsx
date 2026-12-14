import { ArrowUpRight } from 'lucide-react'

const StatsCard = ({ title, value, icon, color }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-blue-300">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">{value}</h2>
        </div>

        <div className={`${color} rounded-xl p-4`}>{icon}</div>
      </div>

      <div className="mt-6 flex items-center text-sm text-emerald-600">
        <ArrowUpRight size={16} />
        <span className="ml-1">Improving</span>
      </div>
    </div>
  )
}

export default StatsCard
