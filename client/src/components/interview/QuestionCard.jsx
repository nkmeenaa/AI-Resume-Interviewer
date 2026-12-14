const difficultyBadge = difficulty => {
  switch (difficulty) {
    case 'Hard':
      return 'border-rose-200 bg-rose-50 text-rose-700'
    case 'Easy':
      return 'border-emerald-200 bg-emerald-50 text-emerald-700'
    default:
      return 'border-amber-200 bg-amber-50 text-amber-800'
  }
}

const QuestionCard = ({
  question,
  questionNumber,
  totalQuestions,
  category,
  topic,
  difficulty,
}) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-xs sm:p-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {questionNumber && totalQuestions && (
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 border border-blue-200">
              Question {questionNumber} of {totalQuestions}
            </span>
          )}

          {category && (
            <span className="rounded-full border border-slate-200 bg-[#f8fafc] px-3 py-1 text-xs font-semibold text-slate-700">
              {category}
            </span>
          )}

          {topic && (
            <span className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
              {topic}
            </span>
          )}
        </div>

        {difficulty && (
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${difficultyBadge(difficulty)}`}
          >
            {difficulty}
          </span>
        )}
      </div>

      <p className="text-lg font-medium leading-8 text-slate-900 sm:text-xl">{question}</p>
    </div>
  )
}

export default QuestionCard
