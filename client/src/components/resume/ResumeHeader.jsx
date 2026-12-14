const ResumeHeader = () => {
  return (
    <div className="space-y-4">
      <div className="inline-flex items-center gap-3 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
        Resume Analysis
      </div>

      <div className="space-y-3">
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
          Build a stronger resume with AI feedback.
        </h1>

        <p className="max-w-3xl text-lg leading-8 text-slate-600">
          Upload a PDF to uncover ATS insights, resume scoring, keyword alignment, and expert
          suggestions for improving your application.
        </p>
      </div>
    </div>
  )
}

export default ResumeHeader
