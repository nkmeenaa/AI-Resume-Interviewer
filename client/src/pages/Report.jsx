import { useEffect, useState, useRef } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

import {
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  CircleOff,
  ChevronDown,
  LoaderCircle,
  BookOpen,
  RotateCcw,
  FileText,
  History as HistoryIcon,
} from 'lucide-react'

import DashboardLayout from '../components/layout/DashboardLayout'
import { getInterview } from '../services/interviewService'
import ReportScoreCard from '../components/report/ReportScoreCard'
import QuestionReviewCard from '../components/report/QuestionReviewCard'

const useCountUp = (target, duration = 1200, start = false) => {
  const [value, setValue] = useState(0)
  const rafRef = useRef(null)

  useEffect(() => {
    if (!start || typeof target !== 'number' || Number.isNaN(target)) return

    const startTime = performance.now()

    const tick = now => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(target * eased)
      if (progress < 1) rafRef.current = requestAnimationFrame(tick)
      else setValue(target)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, duration, start])

  return value
}

const CARD = 'rounded-3xl border border-slate-200/90 bg-white shadow-xs'
const CARD_LG = 'rounded-3xl border border-slate-200/90 bg-white shadow-sm'
const LABEL = 'text-xs font-semibold uppercase tracking-[0.26em] text-slate-500'
const FADE_IN = 'opacity-0 animate-[fadeInUp_0.6s_ease-out_forwards]'

const Report = () => {
  const { interviewId } = useParams()
  const navigate = useNavigate()

  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [mounted, setMounted] = useState(false)
  const [openRec, setOpenRec] = useState(null)
  const [sidebarTab, setSidebarTab] = useState('snapshot')
  const [questionFilter, setQuestionFilter] = useState('all')

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const response = await getInterview(interviewId)
        setReport(response.data)
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load report.')
      } finally {
        setLoading(false)
      }
    }
    fetchReport()
  }, [interviewId])

  useEffect(() => {
    if (!loading && report?.report) {
      const t = setTimeout(() => setMounted(true), 50)
      return () => clearTimeout(t)
    }
  }, [loading, report])

  const animatedScore = useCountUp(report?.overallScore ?? 0, 1400, mounted)

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[70vh] items-center justify-center">
          <div className={`${CARD_LG} w-full max-w-xl p-10 text-center`}>
            <div className="mx-auto mb-6 h-14 w-14 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
            <p className={`${LABEL} mb-4`}>Preparing your AI insights</p>
            <h1 className="mb-2 text-3xl font-bold text-slate-900">Loading Report...</h1>
            <p className="text-slate-500">This should only take a moment.</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (!report) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[70vh] items-center justify-center">
          <div className="w-full max-w-xl rounded-3xl border border-rose-200 bg-white p-10 text-center shadow-xs">
            <h1 className="text-3xl font-bold text-rose-600">Interview not found</h1>
            <p className="mt-3 text-slate-600">We couldn&apos;t retrieve this interview.</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  if (report.status === 'evaluating') {
    return (
      <DashboardLayout>
        <StatusState
          icon={<LoaderCircle size={60} className="animate-spin text-blue-600" />}
          title="Evaluation in Progress"
          description="Your interview answers are currently being evaluated. Your report will be available after processing completes."
          buttonText="Go to History"
          onClick={() => navigate('/history')}
        />
      </DashboardLayout>
    )
  }

  if (report.status === 'failed') {
    return (
      <DashboardLayout>
        <StatusState
          icon={<AlertTriangle size={60} className="text-rose-500" />}
          title="Evaluation Failed"
          description="The AI evaluation could not be completed. Your interview answers are still saved and you can retry generating the report."
          buttonText="Retry Evaluation"
          onClick={() => navigate(`/interview/${interviewId}`)}
        />
      </DashboardLayout>
    )
  }

  if (report.status === 'pending' || report.status === 'started') {
    return (
      <DashboardLayout>
        <StatusState
          icon={<CircleOff size={60} className="text-amber-500" />}
          title="Report Not Ready"
          description="Complete your interview before viewing the AI performance report."
          buttonText="Continue Interview"
          onClick={() => navigate(`/interview/${interviewId}`)}
        />
      </DashboardLayout>
    )
  }

  if (report.status !== 'completed' || !report.report) {
    return (
      <DashboardLayout>
        <StatusState
          icon={<CircleOff size={60} className="text-slate-400" />}
          title="Report Unavailable"
          description="The interview report is currently unavailable."
          buttonText="Go to History"
          onClick={() => navigate('/history')}
        />
      </DashboardLayout>
    )
  }

  const ai = report.report
  const metrics = [
    {
      label: 'Communication',
      value: ai.communication,
      color: 'from-blue-600 to-sky-500',
    },
    {
      label: 'Technical Knowledge',
      value: ai.technicalKnowledge,
      color: 'from-emerald-500 to-cyan-500',
    },
    {
      label: 'Problem Solving',
      value: ai.problemSolving,
      color: 'from-amber-500 to-orange-500',
    },
    {
      label: 'Confidence',
      value: ai.confidence,
      color: 'from-sky-500 to-teal-500',
    },
  ]

  const resumeId = typeof report.resume === 'object' ? report.resume?._id : report.resume

  const indexedQuestions = (report.questions || []).map((q, idx) => ({ q, idx }))
  const filteredQuestions = indexedQuestions.filter(({ q }) => {
    const score = q.score || 0
    if (questionFilter === 'strong') return score >= 8
    if (questionFilter === 'needs_work') return score < 7
    return true
  })

  return (
    <DashboardLayout>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseDot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.3); }
        }
        .live-dot { animation: pulseDot 1.6s ease-in-out infinite; }
      `}</style>

      <div className="mx-auto max-w-7xl space-y-10 px-2 py-6 sm:px-6 lg:px-8">
        {/* HERO */}
        <section
          className={`${FADE_IN} relative overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br from-white via-[#f8fafc] to-sky-50/60 p-8 shadow-sm sm:p-10`}
        >
          <div className="pointer-events-none absolute -right-24 top-8 h-64 w-64 rounded-full bg-sky-200/50 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-8 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-blue-700">
                <LiveDot color="bg-blue-600" />
                AI Interview Insights
              </p>
              <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
                Interview Report
              </h1>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                {report.role || 'Software Engineer'}
                {report.company && report.company !== 'General' ? ` • ${report.company}` : ''}
                {report.difficulty ? ` • ${report.difficulty}` : ''}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {resumeId && (
                <button
                  type="button"
                  onClick={() => navigate(`/interview/setup/${resumeId}`)}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                  <RotateCcw size={16} />
                  Practice Again
                </button>
              )}
              <button
                type="button"
                onClick={() => navigate('/history')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <HistoryIcon size={16} />
                History
              </button>
            </div>
          </div>

          <div className="relative mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-[auto_1fr_1fr]">
            <div
              className={`${FADE_IN} [animation-delay:80ms] ${CARD} flex items-center gap-6 p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-blue-300`}
            >
              <ScoreGauge score={animatedScore} />
              <div>
                <p className={LABEL}>Overall score</p>
                <p className="mt-2 text-3xl font-bold tabular-nums text-slate-900">
                  {Math.round(animatedScore)}%
                </p>
                <p className="mt-1 text-sm text-slate-500">Live AI evaluation</p>
              </div>
            </div>

            <div
              className={`${FADE_IN} [animation-delay:160ms] ${CARD} p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-blue-300`}
            >
              <p className={LABEL}>Status</p>
              <p className="mt-4 text-3xl font-semibold capitalize text-slate-900">
                {report.status || 'Pending'}
              </p>
              <p className="mt-3 text-slate-600">Current interview lifecycle state.</p>
            </div>

            <div
              className={`${FADE_IN} [animation-delay:240ms] ${CARD} p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-blue-300`}
            >
              <p className={LABEL}>Hiring signal</p>
              <p className="mt-4 text-3xl font-semibold capitalize text-slate-900">
                {report.report.hiringDecision || 'Insight'}
              </p>
              <p className="mt-3 text-slate-600">AI recommendation for this round.</p>
            </div>
          </div>
        </section>

        {/* SCORE CARD + STRENGTHS/WEAKNESSES */}
        <div className="grid gap-8 xl:grid-cols-[1.7fr_0.95fr]">
          <div className="space-y-6">
            <div className={`${FADE_IN} [animation-delay:120ms]`}>
              <ReportScoreCard report={report} />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className={`${FADE_IN} [animation-delay:160ms]`}>
                <ProfileCard
                  title="Strengths"
                  items={ai.strengths}
                  accent="from-emerald-50/80 via-white to-white"
                />
              </div>
              <div className={`${FADE_IN} [animation-delay:220ms]`}>
                <ProfileCard
                  title="Weaknesses"
                  items={ai.weaknesses}
                  accent="from-rose-50/80 via-white to-white"
                />
              </div>
            </div>
          </div>

          {/* SIDEBAR */}
          <aside className="space-y-6">
            <div className={`${FADE_IN} [animation-delay:200ms] ${CARD_LG} p-8`}>
              <div className="flex gap-2 rounded-2xl border border-slate-200 bg-[#f8fafc] p-1.5">
                <TabButton
                  active={sidebarTab === 'snapshot'}
                  onClick={() => setSidebarTab('snapshot')}
                >
                  Snapshot
                </TabButton>
                <TabButton
                  active={sidebarTab === 'insights'}
                  onClick={() => setSidebarTab('insights')}
                >
                  What the AI saw
                </TabButton>
              </div>

              {sidebarTab === 'snapshot' ? (
                <div className="mt-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">Performance Snapshot</h2>
                      <p className="mt-2 leading-7 text-slate-600">
                        Visual score overview to help you see which areas are strongest.
                      </p>
                    </div>
                    <span className="rounded-full border border-slate-200 bg-[#f8fafc] px-4 py-2 text-sm font-medium tabular-nums text-slate-700">
                      {Math.round(animatedScore)}% overall
                    </span>
                  </div>
                  <div className="mt-8 space-y-5">
                    {metrics.map((m, i) => (
                      <ProgressRow key={m.label} {...m} animate={mounted} delay={i * 120} />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-6">
                  <h2 className="text-2xl font-bold text-slate-900">What the AI saw</h2>
                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    {renderInsightChip('Clear explanations', ai.communication >= 7)}
                    {renderInsightChip('Strong technical depth', ai.technicalKnowledge >= 7)}
                    {renderInsightChip('Great composure', ai.confidence >= 7)}
                    {renderInsightChip('Good problem framing', ai.problemSolving >= 7)}
                  </div>
                </div>
              )}
            </div>

            {/* STUDY TOPICS */}
            {Array.isArray(ai.studyTopics) && ai.studyTopics.length > 0 && (
              <div className={`${FADE_IN} [animation-delay:260ms] ${CARD_LG} p-7`}>
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                    <BookOpen size={18} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">Recommended Study Topics</h2>
                    <p className="text-xs text-slate-500">Focus on these before your next round</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {ai.studyTopics.map((topic, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1.5 text-xs font-semibold text-blue-700"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {/* RECOMMENDATIONS */}
        <div
          className={`${FADE_IN} [animation-delay:280ms] ${CARD_LG} w-full p-8 transition-transform duration-300 hover:-translate-y-0.5`}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Action Plan & Recommendations</h2>
              <p className="mt-2 leading-7 text-slate-600">
                Practical actions the AI identified to boost your next round.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
              Focus areas
            </span>
          </div>

          <div className="mt-6 grid w-full grid-cols-1 gap-4">
            {ai.recommendations?.length ? (
              ai.recommendations.map((item, index) => {
                const isOpen = openRec === index
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setOpenRec(isOpen ? null : index)}
                    className={`${FADE_IN} group w-full rounded-3xl border p-5 text-left transition-all duration-300 ${
                      isOpen
                        ? 'border-emerald-400 bg-white shadow-sm'
                        : 'border-slate-200 bg-[#f8fafc] hover:-translate-y-1 hover:border-emerald-300 hover:bg-white'
                    }`}
                    style={{ animationDelay: `${320 + index * 70}ms` }}
                  >
                    <div className="flex w-full gap-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 font-bold text-emerald-700 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-110">
                        {String(index + 1).padStart(2, '0')}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-3">
                          <h4 className="font-semibold text-slate-900">
                            Recommendation {index + 1}
                          </h4>
                          <ChevronDown
                            size={18}
                            className={`shrink-0 text-slate-400 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-emerald-600' : ''
                            }`}
                          />
                        </div>
                        <p
                          className={`mt-2 leading-7 text-slate-600 transition-all duration-300 ${
                            isOpen ? 'line-clamp-none' : 'line-clamp-2'
                          }`}
                        >
                          {item}
                        </p>
                      </div>
                    </div>
                  </button>
                )
              })
            ) : (
              <div className="text-slate-500">No recommendations available.</div>
            )}
          </div>
        </div>

        {/* QUESTION REVIEW */}
        <div className={`${FADE_IN} [animation-delay:340ms] ${CARD_LG} w-full p-8`}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Question-by-Question Feedback</h2>
              <p className="mt-2 leading-7 text-slate-600">
                Scores, improvement tips, and suggested model answers for every question.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: `All (${indexedQuestions.length})` },
                {
                  key: 'strong',
                  label: `Strong (${indexedQuestions.filter(({ q }) => (q.score || 0) >= 8).length})`,
                },
                {
                  key: 'needs_work',
                  label: `Needs Work (${indexedQuestions.filter(({ q }) => (q.score || 0) < 7).length})`,
                },
              ].map(tab => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setQuestionFilter(tab.key)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                    questionFilter === tab.key
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'border border-slate-200 bg-[#f8fafc] text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid w-full grid-cols-1 gap-6">
            {filteredQuestions.length > 0 ? (
              filteredQuestions.map(({ q, idx }) => (
                <div key={idx} className="w-full">
                  <QuestionReviewCard question={q} index={idx} />
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-[#f8fafc] p-8 text-center text-sm text-slate-500">
                No questions match this filter.
              </div>
            )}
          </div>
        </div>

        {/* POST-FEEDBACK NEXT STEPS */}
        <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-blue-200 bg-gradient-to-r from-sky-50 via-white to-blue-50 p-7 sm:flex-row">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Ready for your next step?</h3>
            <p className="mt-1 text-sm text-slate-600">
              Retake a tailored mock interview or refine your resume with what you learned.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {resumeId && (
              <button
                type="button"
                onClick={() => navigate(`/resume/${resumeId}`)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <FileText size={16} />
                View Resume
              </button>
            )}
            {resumeId && (
              <button
                type="button"
                onClick={() => navigate(`/interview/setup/${resumeId}`)}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <RotateCcw size={16} />
                Start New Interview
              </button>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

const LiveDot = ({ color }) => (
  <span className="relative flex h-2 w-2">
    <span className={`live-dot absolute inline-flex h-full w-full rounded-full ${color}`} />
    <span className={`relative inline-flex h-2 w-2 rounded-full ${color}`} />
  </span>
)

const TabButton = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex-1 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 ${
      active ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'
    }`}
  >
    {children}
  </button>
)

const ScoreGauge = ({ score = 0, size = 84, strokeWidth = 8 }) => {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (Math.min(Math.max(score, 0), 100) / 100) * circumference

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="shrink-0 -rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        strokeWidth={strokeWidth}
        className="fill-none stroke-slate-200"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        className="fill-none stroke-blue-600 transition-[stroke-dashoffset] duration-300 ease-out"
      />
    </svg>
  )
}

const ProfileCard = ({ title, items, accent }) => {
  const isStrength = title === 'Strengths'

  return (
    <div
      className={`h-full rounded-3xl border border-slate-200/90 bg-gradient-to-br ${accent} p-7 shadow-xs transition-transform duration-300 hover:-translate-y-1`}
    >
      <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
      <div className="mt-5 space-y-3">
        {items?.length ? (
          items.map((item, index) => (
            <div
              key={index}
              className={`${FADE_IN} flex items-start gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300`}
              style={{ animationDelay: `${index * 90}ms` }}
            >
              {isStrength ? (
                <CheckCircle2 size={22} className="mt-1 shrink-0 text-emerald-600" />
              ) : (
                <AlertTriangle size={22} className="mt-1 shrink-0 text-amber-500" />
              )}
              <p className="leading-7 text-slate-700">{item}</p>
            </div>
          ))
        ) : (
          <div className="text-slate-500">Nothing to display.</div>
        )}
      </div>
    </div>
  )
}

const ProgressRow = ({ label, value, color, animate, delay = 0 }) => {
  const percentage = Math.round(((value || 0) / 10) * 100)
  const [width, setWidth] = useState(0)

  useEffect(() => {
    if (!animate) return
    const t = setTimeout(() => setWidth(percentage), delay)
    return () => clearTimeout(t)
  }, [animate, percentage, delay])

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>{label}</span>
        <span className="font-semibold tabular-nums text-slate-900">{value}/10</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${color} transition-all duration-1000 ease-out`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  )
}

const renderInsightChip = (label, active) => (
  <div
    key={label}
    className={`flex items-center gap-3 rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-0.5 ${
      active
        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
        : 'border-slate-200 bg-[#f8fafc] text-slate-500'
    }`}
  >
    {active ? (
      <Sparkles size={18} className="animate-pulse text-emerald-600" />
    ) : (
      <CircleOff size={18} />
    )}
    <span className="text-sm font-medium">{label}</span>
  </div>
)

const StatusState = ({ icon, title, description, buttonText, onClick }) => {
  return (
    <div className="flex min-h-[70vh] items-center justify-center">
      <div className={`${CARD_LG} w-full max-w-xl p-10 text-center`}>
        <div className="flex justify-center">{icon}</div>
        <h1 className="mt-6 text-3xl font-bold text-slate-900">{title}</h1>
        <p className="mt-4 leading-7 text-slate-600">{description}</p>

        <button
          type="button"
          onClick={onClick}
          className="mt-8 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          {buttonText}
        </button>
      </div>
    </div>
  )
}

export default Report
