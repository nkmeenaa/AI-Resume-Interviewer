import { AlertTriangle, CheckCircle, LoaderCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import toast from 'react-hot-toast'

import { evaluateInterview } from '../../services/interviewService'

const FinishInterview = ({ answers, interviewId, onReviewAnswers }) => {
  const navigate = useNavigate()
  const [generatingReport, setGeneratingReport] = useState(false)

  const firstUnansweredIndex = answers.findIndex(q => !q.answer || !q.answer.trim())
  const answeredCount = answers.filter(q => q.answer && q.answer.trim()).length
  const allAnswered = firstUnansweredIndex === -1

  const handleGenerateReport = async () => {
    if (generatingReport) return

    if (!allAnswered) {
      toast.error(`Please answer Question ${firstUnansweredIndex + 1} before generating the report.`)
      return
    }

    try {
      setGeneratingReport(true)
      await evaluateInterview(interviewId)
      toast.success('Interview evaluated successfully!')
      navigate(`/report/${interviewId}`, { replace: true })
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate report.')
    } finally {
      setGeneratingReport(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl py-12 text-center">
      {allAnswered ? (
        <CheckCircle className="mx-auto text-emerald-500" size={76} />
      ) : (
        <AlertTriangle className="mx-auto text-amber-500" size={76} />
      )}

      <h1 className="mt-6 text-4xl font-bold text-slate-900">
        {allAnswered ? 'Interview Completed 🎉' : 'Almost Done!'}
      </h1>

      <p className="mt-3 text-slate-600">
        {allAnswered
          ? `All ${answers.length} answers recorded. Ready for AI evaluation.`
          : `${answeredCount} of ${answers.length} questions answered. Complete the remaining question(s) to evaluate.`}
      </p>

      <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-xs">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">Your Answers</h2>
          <span className="rounded-full border border-slate-200 bg-[#f8fafc] px-3 py-1 text-xs font-semibold text-slate-600">
            {answeredCount} / {answers.length} answered
          </span>
        </div>

        {answers.map((question, index) => {
          const isEmpty = !question.answer || !question.answer.trim()
          return (
            <div
              key={question._id || index}
              className="mb-6 border-b border-slate-100 pb-4 last:mb-0 last:border-b-0"
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold text-slate-900">
                  Question {index + 1}
                  {question.category && (
                    <span className="ml-2 text-xs font-medium text-slate-500">
                      ({question.category})
                    </span>
                  )}
                </h3>
                {onReviewAnswers && (
                  <button
                    type="button"
                    onClick={() => onReviewAnswers(index)}
                    className="text-xs font-semibold text-blue-600 hover:underline"
                  >
                    {isEmpty ? 'Answer now' : 'Edit'}
                  </button>
                )}
              </div>

              <p className={`mt-2 ${isEmpty ? 'italic text-amber-600' : 'text-slate-600'}`}>
                {isEmpty ? 'Not answered yet' : question.answer}
              </p>
            </div>
          )
        })}
      </div>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        {onReviewAnswers && (
          <button
            type="button"
            onClick={() => onReviewAnswers(allAnswered ? 0 : firstUnansweredIndex)}
            disabled={generatingReport}
            className="rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
          >
            {allAnswered
              ? 'Review / Edit Answers'
              : `Answer Question ${firstUnansweredIndex + 1}`}
          </button>
        )}

        <button
          onClick={handleGenerateReport}
          disabled={generatingReport || !allAnswered}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {generatingReport ? (
            <>
              <LoaderCircle size={20} className="animate-spin" />
              Evaluating Answers...
            </>
          ) : (
            'Generate AI Report'
          )}
        </button>
      </div>
    </div>
  )
}

export default FinishInterview
