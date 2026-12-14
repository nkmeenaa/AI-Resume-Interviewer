import { CheckCircle2, FileText, Mic, Sparkles, TrendingUp } from 'lucide-react'

const matchedSkills = ['React', 'Node.js', 'TypeScript', 'REST APIs', 'MongoDB']

const scoreBars = [
  { label: 'Technical Depth', value: 91 },
  { label: 'Clarity & Structure', value: 86 },
  { label: 'Resume Alignment', value: 88 },
]

const HeroDashboard = () => {
  return (
    <div className="relative">
      {/* Soft snow-sky ambient aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-sky-200/60 via-blue-100/40 to-cyan-100/60 blur-2xl"
      />

      <div className="relative rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-xl shadow-slate-200/70 backdrop-blur-xl sm:p-8">
        {/* Top window bar */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Sparkles size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">AI Interview Workspace</p>
              <p className="text-xs text-slate-500">Full-Stack Engineer • Live Evaluation</p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            AI Ready
          </span>
        </div>

        {/* Metrics row */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-4">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium">ATS Resume Score</span>
              <FileText size={15} className="text-blue-600" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-slate-900">88%</span>
              <span className="text-xs font-semibold text-emerald-600">+14% vs avg</span>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-[#f8fafc] p-4">
            <div className="flex items-center justify-between text-slate-500">
              <span className="text-xs font-medium">Interview Score</span>
              <TrendingUp size={15} className="text-sky-600" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-blue-600">90%</span>
              <span className="text-xs font-semibold text-slate-600">5 / 5 Answered</span>
            </div>
          </div>
        </div>

        {/* Sample AI Prompt */}
        <div className="mt-5 rounded-2xl border border-blue-100 bg-sky-50/70 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
            <Mic size={14} />
            <span>Tailored Question #3</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            “Your resume highlights building JWT auth with Express & MongoDB. How would you handle
            token revocation and rate-limiting at scale?”
          </p>
        </div>

        {/* Breakdown bars */}
        <div className="mt-5 space-y-3">
          {scoreBars.map(item => (
            <div key={item.label}>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-medium text-slate-600">{item.label}</span>
                <span className="font-semibold text-slate-900">{item.value}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-500"
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Matched Keywords */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <p className="mb-3 flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <CheckCircle2 size={14} className="text-emerald-600" />
            Extracted Resume Keywords
          </p>
          <div className="flex flex-wrap gap-2">
            {matchedSkills.map(skill => (
              <span
                key={skill}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroDashboard
