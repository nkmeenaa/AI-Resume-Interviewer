const Badge = ({ children, className = '' }) => {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-700 sm:text-sm ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge
