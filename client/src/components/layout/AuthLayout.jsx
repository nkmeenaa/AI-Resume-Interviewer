import { Link } from 'react-router-dom'
import { ArrowLeft, Sparkles } from 'lucide-react'

const AuthLayout = ({ children, maxWidth = 'max-w-md' }) => {
  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-gradient-to-b from-white via-[#f8fafc] to-sky-50/40 px-5 py-8 text-slate-900 sm:px-6">
      {/* Subtle snow-grid and ambient sky glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[560px] -translate-x-1/2 rounded-full bg-sky-200/45 blur-[120px]"
      />

      {/* Top Navigation */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between">
        <Link to="/" className="group flex items-center gap-2.5 text-slate-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-md shadow-blue-500/20">
            <Sparkles size={18} />
          </span>
          <span className="text-lg font-bold tracking-tight">
            Interview<span className="text-blue-600">AI</span>
          </span>
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to Home
        </Link>
      </div>

      {/* Centered Auth Card */}
      <div className="relative z-10 my-8 flex flex-1 items-center justify-center">
        <div className={`w-full ${maxWidth}`}>{children}</div>
      </div>

      <p className="relative z-10 text-center text-xs text-slate-500">
        Secure JWT authentication • InterviewAI Platform
      </p>
    </div>
  )
}

export default AuthLayout
