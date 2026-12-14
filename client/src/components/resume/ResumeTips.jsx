const ResumeTips = ({ analysis }) => {
  const suggestions = analysis.analysis.suggestions || []

  const getPriorityColor = priority => {
    switch (priority) {
      case 'High':
        return 'bg-rose-100 text-rose-700 border border-rose-200'
      case 'Medium':
        return 'bg-amber-100 text-amber-800 border border-amber-200'
      default:
        return 'bg-emerald-100 text-emerald-700 border border-emerald-200'
    }
  }

  return (
    <div className="rounded-[2rem] border border-slate-200/90 bg-white p-8 shadow-xs">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">
            Resume Review
          </p>
          <h2 className="text-3xl font-bold text-slate-900">AI Suggestions</h2>
        </div>

        <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-[#f8fafc] px-4 py-2 text-sm text-slate-700">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
            {suggestions.length}
          </span>
          <span>{suggestions.length === 1 ? 'Suggestion' : 'Suggestions'}</span>
        </div>
      </div>

      <div className="max-h-[700px] space-y-4 overflow-y-auto pr-2">
        {suggestions.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-[#f8fafc] p-8 text-center text-slate-500">
            No suggestions available yet. Upload your resume to get instant feedback.
          </div>
        ) : (
          suggestions.map((item, index) => (
            <div
              key={index}
              className="group relative flex items-start gap-4 rounded-[1.8rem] border border-slate-200 bg-[#f8fafc] p-5 transition-transform duration-200 hover:-translate-y-1 hover:bg-white hover:shadow-sm"
            >
              <div
                className={`h-12 w-1.5 shrink-0 rounded-full ${
                  item.priority === 'High'
                    ? 'bg-rose-500'
                    : item.priority === 'Medium'
                      ? 'bg-amber-400'
                      : 'bg-emerald-500'
                }`}
              />

              <div className="flex-1">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getPriorityColor(item.priority)}`}
                  >
                    {item.priority}
                  </span>
                </div>

                <p className="mt-3 whitespace-pre-wrap leading-7 text-slate-600">
                  {item.description}
                </p>

                {item.suggestions && item.suggestions.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.suggestions.map((s, i) => (
                      <span
                        key={i}
                        className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-700"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default ResumeTips
