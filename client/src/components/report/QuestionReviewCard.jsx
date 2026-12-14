import { useState } from 'react'
import { CheckCircle2, ChevronDown, Lightbulb, Sparkles } from 'lucide-react'

const QuestionReviewCard = ({ question, index }) => {
  const [showIdeal, setShowIdeal] = useState(false)
  const score = question.score || 0

  const color =
    score >= 8
      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
      : score >= 6
        ? 'bg-amber-50 text-amber-700 border border-amber-200'
        : 'bg-rose-50 text-rose-700 border border-rose-200'

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-[#f8fafc] p-7 transition-all duration-300 hover:border-blue-200 hover:bg-white hover:shadow-sm sm:p-8">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="text-xl font-bold text-slate-900">Question {index + 1}</h2>
          {question.category && (
            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">
              {question.category}
            </span>
          )}
          {question.topic && (
            <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
              {question.topic}
            </span>
          )}
        </div>

        <div className={`inline-flex w-fit items-center rounded-full px-4 py-2 ${color}`}>
          <span className="text-sm font-semibold">Score</span>
          <span className="ml-3 text-lg font-bold tracking-tight">{score}/10</span>
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-600">Question</h3>
        <p className="mt-2 font-medium text-slate-900">{question.question}</p>
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
          Your Answer
        </h3>
        <p className="mt-2 whitespace-pre-wrap rounded-2xl border border-slate-200/80 bg-white p-4 text-sm leading-7 text-slate-700">
          {question.answer}
        </p>
      </div>

      <div className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
          AI Feedback
        </h3>

        <div className="mt-2.5 flex gap-3">
          <CheckCircle2 className="mt-1 shrink-0 text-emerald-600" size={18} />
          <p className="leading-7 text-slate-700">{question.feedback}</p>
        </div>
      </div>

      {question.improvement && (
        <div className="mt-5 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4">
          <div className="flex items-start gap-2.5">
            <Lightbulb size={18} className="mt-0.5 shrink-0 text-amber-600" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
                How to Improve
              </p>
              <p className="mt-1 text-sm leading-6 text-amber-950">{question.improvement}</p>
            </div>
          </div>
        </div>
      )}

      {question.idealAnswer && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowIdeal(prev => !prev)}
            aria-expanded={showIdeal}
            className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
          >
            <Sparkles size={14} />
            {showIdeal ? 'Hide Suggested Strong Answer' : 'View Suggested Strong Answer'}
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${showIdeal ? 'rotate-180' : ''}`}
            />
          </button>

          {showIdeal && (
            <div className="mt-3 rounded-2xl border border-blue-200/80 bg-blue-50/60 p-4 text-sm leading-7 text-slate-800">
              {question.idealAnswer}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default QuestionReviewCard
