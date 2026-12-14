const AuthCard = ({ title, subtitle, children }) => {
  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white/95 p-7 shadow-xl shadow-slate-200/70 backdrop-blur-xl sm:p-9">
      <div className="mb-7">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-2 text-sm text-slate-600">{subtitle}</p>}
      </div>

      {children}
    </div>
  )
}

export default AuthCard
