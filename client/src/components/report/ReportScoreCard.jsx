import { CircularProgressbar, buildStyles } from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'

const ReportScoreCard = ({ report }) => {
  const score = Math.round(report.overallScore || 0)

  const getGrade = () => {
    if (score >= 90) return 'A+'
    if (score >= 80) return 'A'
    if (score >= 70) return 'B'
    if (score >= 60) return 'C'
    return 'D'
  }

  const getDecision = () => {
    const aiDecision = (report.report?.hiringDecision || '').trim()

    if (aiDecision) {
      const lower = aiDecision.toLowerCase()
      if (lower.includes('strong') || lower === 'recommended' || lower === 'hire') {
        return {
          text: aiDecision,
          color: 'text-emerald-700',
          bg: 'bg-emerald-50 border-emerald-200',
        }
      }
      if (lower.includes('borderline') || lower.includes('maybe')) {
        return {
          text: aiDecision,
          color: 'text-amber-700',
          bg: 'bg-amber-50 border-amber-200',
        }
      }
      return {
        text: aiDecision,
        color: 'text-rose-700',
        bg: 'bg-rose-50 border-rose-200',
      }
    }

    if (score >= 80) {
      return {
        text: 'Recommended',
        color: 'text-emerald-700',
        bg: 'bg-emerald-50 border-emerald-200',
      }
    }

    if (score >= 60) {
      return {
        text: 'Borderline',
        color: 'text-amber-700',
        bg: 'bg-amber-50 border-amber-200',
      }
    }

    return {
      text: 'Not Recommended',
      color: 'text-rose-700',
      bg: 'bg-rose-50 border-rose-200',
    }
  }

  const decision = getDecision()

  const formatDuration = seconds => {
    if (!seconds || seconds <= 0) return '—'
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Score Card */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-xs">
        <h2 className="mb-8 text-2xl font-bold text-slate-900">Overall Performance</h2>

        <div className="flex flex-wrap items-center gap-10">
          <div className="h-44 w-44">
            <CircularProgressbar
              value={score}
              text={`${score}%`}
              styles={buildStyles({
                textColor: '#0f172a',
                pathColor: '#2563eb',
                trailColor: '#e2e8f0',
                textSize: '18px',
              })}
            />
          </div>

          <div>
            <h3 className="mb-2 text-slate-500">Grade</h3>
            <p className="text-6xl font-bold text-blue-600">{getGrade()}</p>

            <div
              className={`mt-6 inline-flex items-center rounded-full border px-4 py-2 ${decision.bg}`}
            >
              <span className={`font-semibold ${decision.color}`}>{decision.text}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-xs">
        <h2 className="mb-6 text-2xl font-bold text-slate-900">AI Summary</h2>

        <p className="leading-8 text-slate-600">
          {report.report?.summary || report.summary || 'Evaluation complete.'}
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <InfoCard title="Questions" value={report.questions.length} />
          <InfoCard title="Duration" value={formatDuration(report.durationInSeconds)} />
          <InfoCard
            title="Interview Date"
            value={new Date(report.updatedAt).toLocaleDateString()}
          />
          <InfoCard title="Average Score" value={`${score}%`} />
        </div>
      </div>
    </div>
  )
}

const InfoCard = ({ title, value }) => (
  <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-5">
    <p className="text-sm text-slate-500">{title}</p>
    <p className="mt-2 text-xl font-semibold text-slate-900">{value}</p>
  </div>
)

export default ReportScoreCard
