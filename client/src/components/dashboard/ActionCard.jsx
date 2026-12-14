import { ArrowRight } from 'lucide-react'

const ActionCard = ({ title, description, icon, color, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-xs transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
    >
      <div className={`inline-flex rounded-xl p-3 ${color}`}>{icon}</div>

      <h3 className="mt-5 text-xl font-semibold text-slate-900">{title}</h3>

      <p className="mt-2 text-slate-600">{description}</p>

      <div className="mt-5 flex items-center font-medium text-blue-600">
        Open
        <ArrowRight className="ml-2" size={18} />
      </div>
    </button>
  )
}

export default ActionCard
