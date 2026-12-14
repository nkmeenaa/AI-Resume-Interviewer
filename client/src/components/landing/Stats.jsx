import Container from '../ui/Container'

const stats = [
  { value: '< 30s', label: 'AI Resume ATS Analysis' },
  { value: '100%', label: 'Resume-Tailored Questions' },
  { value: '5+ Metrics', label: 'Scored Per Answer' },
  { value: '24/7', label: 'Instant Coaching & Reports' },
]

const Stats = () => {
  return (
    <section className="border-y border-slate-200/80 bg-white py-12">
      <Container>
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map(stat => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200/80 bg-[#f8fafc] px-6 py-5 text-center transition hover:border-blue-200 hover:bg-white hover:shadow-sm"
            >
              <p className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs font-medium text-slate-600 sm:text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Stats
