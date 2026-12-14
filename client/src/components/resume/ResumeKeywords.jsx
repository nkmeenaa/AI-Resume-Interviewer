const ResumeKeywords = ({ analysis }) => {
  const detectedSkills = analysis.analysis?.detectedSkills || []
  const missingSkills = analysis.analysis?.missingSkills || []
  const hasJD = Boolean(analysis.jobDescription?.trim())

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-slate-200/90 bg-white p-8 shadow-xs">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Detected Skills</h2>
            <p className="mt-2 text-slate-600">Key skills extracted from your resume content.</p>
          </div>
          <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
            {detectedSkills.length} skills
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {detectedSkills.map(skill => (
            <span
              key={skill}
              className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {missingSkills.length > 0 && (
        <div className="rounded-[2rem] border border-slate-200/90 bg-white p-8 shadow-xs">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {hasJD ? 'Missing Job Description Keywords' : 'Recommended Skills to Add'}
              </h2>
              <p className="mt-2 text-slate-600">
                {hasJD
                  ? 'Skills and requirements from the target job description that are missing or underrepresented.'
                  : 'High-impact skills and engineering keywords that could strengthen your resume.'}
              </p>
            </div>
            <span className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-800">
              {missingSkills.length} gaps
            </span>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {missingSkills.map(skill => (
              <span
                key={skill}
                className="rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-medium text-amber-800"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ResumeKeywords
