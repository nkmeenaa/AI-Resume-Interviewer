const InterviewProgress = ({ current, total }) => {
  const percent = (current / total) * 100

  return (
    <div className="mb-8">
      <div className="mb-2 flex justify-between text-sm font-medium text-slate-600">
        <span>Question {current}</span>
        <span>
          {current}/{total}
        </span>
      </div>

      <div className="h-3 rounded-full bg-slate-200">
        <div
          className="h-3 rounded-full bg-blue-600 transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}

export default InterviewProgress
