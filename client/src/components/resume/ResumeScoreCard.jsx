import { useNavigate } from 'react-router-dom'
import { Briefcase, CheckCircle2, PlayCircle } from 'lucide-react'

import Button from '../ui/Button'

const ResumeScoreCard = ({ analysis }) => {
  const navigate = useNavigate()
  const result = analysis.analysis || {}
  const hasJDMatch = typeof result.jdMatchScore === 'number'

  const handleStartInterview = () => {
    navigate(`/interview/setup/${analysis._id}`)
  }

  return (
    <div className="rounded-[2rem] border border-slate-200/90 bg-white p-8 shadow-xs">
      <div className="grid gap-8 xl:grid-cols-[1.35fr_0.65fr] xl:items-center">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
              ATS + Resume Score
            </span>
            {hasJDMatch && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                <Briefcase size={14} />
                Job Description Match: {result.jdMatchScore}%
              </span>
            )}
          </div>

          <div>
            <h2 className="text-3xl font-bold text-slate-900">Resume performance</h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              {result.summary ||
                result.overallFeedback ||
                'This score reflects how well your resume is optimized for hiring teams and applicant tracking systems.'}
            </p>
          </div>

          {Array.isArray(result.strengths) && result.strengths.length > 0 && (
            <div className="pt-2">
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Key Strengths
              </p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {result.strengths.slice(0, 4).map((strength, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="rounded-[1.75rem] border border-slate-200 bg-[#f8fafc] p-6 text-center">
          <p className="text-sm uppercase tracking-[0.16em] text-slate-500">Final Resume Score</p>
          <p className="mt-4 text-6xl font-bold text-blue-600">{result.resumeScore}%</p>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-600">
            <span>ATS Score: {result.atsScore}%</span>
            {hasJDMatch && (
              <>
                <span className="text-slate-300">•</span>
                <span className="font-semibold text-emerald-700">
                  JD Match: {result.jdMatchScore}%
                </span>
              </>
            )}
          </div>

          <Button
            onClick={handleStartInterview}
            className="mt-7 flex w-full items-center justify-center gap-3"
          >
            <PlayCircle size={18} />
            Start AI Interview
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ResumeScoreCard
