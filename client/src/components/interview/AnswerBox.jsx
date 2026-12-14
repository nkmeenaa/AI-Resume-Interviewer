const AnswerBox = ({ answer, setAnswer, category = '', disabled = false }) => {
  const trimmed = answer.trim()
  const wordCount = trimmed ? trimmed.split(/\s+/).length : 0

  const tip =
    category === 'Behavioral'
      ? 'Tip: Structure your response with Situation, Task, Action, and measurable Result (STAR).'
      : 'Tip: Explain your reasoning, trade-offs, edge cases, and concrete project examples.'

  return (
    <div className="mt-8">
      <div className="mb-2.5 flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
        <label htmlFor="interview-answer" className="text-sm font-semibold text-slate-800">
          Your Answer
        </label>
        <span className="text-xs text-slate-500">
          {wordCount} {wordCount === 1 ? 'word' : 'words'} • {answer.length} chars
        </span>
      </div>

      <textarea
        id="interview-answer"
        rows={8}
        value={answer}
        disabled={disabled}
        onChange={e => setAnswer(e.target.value)}
        placeholder="Type your detailed answer here..."
        className="w-full rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 placeholder-slate-400 shadow-xs outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-50 disabled:opacity-70"
      />

      <p className="mt-2 text-xs text-slate-500">{tip}</p>
    </div>
  )
}

export default AnswerBox
