const QuestionNavigator = ({ questions, currentQuestion, onQuestionChange }) => {
  return (
    <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Question Navigator</h2>

        <p className="text-sm text-slate-500">
          {currentQuestion + 1} / {questions.length}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {questions.map((question, index) => {
          const answered = question.answer?.trim().length > 0
          const active = index === currentQuestion

          return (
            <button
              key={index}
              onClick={() => onQuestionChange(index)}
              className={`h-12 w-12 rounded-xl border font-semibold transition-all duration-200 ${
                active
                  ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                  : answered
                    ? 'border-emerald-500 bg-emerald-500 text-white'
                    : 'border-slate-200 bg-[#f8fafc] text-slate-700 hover:border-blue-400'
              }`}
            >
              {index + 1}
            </button>
          )
        })}
      </div>

      <div className="mt-6 flex items-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-blue-600" />
          <span className="text-slate-600">Current</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-emerald-500" />
          <span className="text-slate-600">Answered</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded border border-slate-300 bg-slate-100" />
          <span className="text-slate-600">Unanswered</span>
        </div>
      </div>
    </div>
  )
}

export default QuestionNavigator
