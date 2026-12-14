import Badge from './Badge'

const SectionTitle = ({ badge, title, subtitle, align = 'center', className = '' }) => {
  const alignment = align === 'left' ? 'text-left' : 'text-center mx-auto'

  return (
    <div className={`mb-14 max-w-2xl ${alignment} ${className}`}>
      {badge && (
        <div className="mb-4">
          <Badge>{badge}</Badge>
        </div>
      )}

      <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-tight">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">{subtitle}</p>
      )}
    </div>
  )
}

export default SectionTitle
