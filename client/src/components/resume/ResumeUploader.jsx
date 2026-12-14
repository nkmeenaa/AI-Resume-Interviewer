import { useRef, useState } from 'react'
import { UploadCloud, FileText, X, Briefcase, ChevronDown, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'

import Button from '../ui/Button'
import { uploadResume } from '../../services/resumeService'

const MAX_JD_LENGTH = 6000

const ResumeUploader = ({ setAnalysis, onUploadSuccess }) => {
  const inputRef = useRef(null)

  const [file, setFile] = useState(null)
  const [jobDescription, setJobDescription] = useState('')
  const [showJobDescription, setShowJobDescription] = useState(false)
  const [loading, setLoading] = useState(false)

  const chooseFile = () => {
    inputRef.current.click()
  }

  const handleFileChange = e => {
    const selected = e.target.files[0]
    if (!selected) return

    if (selected.type !== 'application/pdf') {
      toast.error('Only PDF files are allowed')
      return
    }

    if (selected.size > 5 * 1024 * 1024) {
      toast.error('Maximum file size is 5 MB')
      return
    }

    setFile(selected)
  }

  const removeFile = () => {
    setFile(null)
    inputRef.current.value = ''
  }

  const handleUpload = async () => {
    if (!file) return

    try {
      setLoading(true)
      const response = await uploadResume(file, jobDescription)

      toast.success('Resume analyzed successfully!')
      setAnalysis(response.data)

      if (onUploadSuccess) {
        onUploadSuccess()
      }

      setFile(null)
      setJobDescription('')
      inputRef.current.value = ''
    } catch (error) {
      toast.error(error.response?.data?.message || 'Resume upload failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="rounded-[2rem] border border-slate-200/90 bg-white p-8 shadow-xs sm:p-10">
      <div className="flex flex-col items-center gap-5 text-center">
        <div className="rounded-3xl border border-blue-100 bg-blue-50 p-5">
          <UploadCloud size={52} className="text-blue-600" />
        </div>

        <div>
          <h2 className="text-3xl font-semibold text-slate-900">Upload your resume</h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            Upload a PDF to get instant feedback on formatting, ATS score, and resume strength.
          </p>
        </div>
      </div>

      {/* Optional Job Description Accordion / Box */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-[#f8fafc] p-4 sm:p-5">
        <button
          type="button"
          onClick={() => setShowJobDescription(prev => !prev)}
          aria-expanded={showJobDescription}
          className="flex w-full items-center justify-between gap-3 text-left"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <Briefcase size={18} />
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-slate-900">
                  Target Job Description
                </span>
                <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-500">
                  Optional
                </span>
                {jobDescription.trim() && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                    <Sparkles size={11} />
                    JD Match Active
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                Paste a job description so AI can score role fit and highlight missing keywords.
              </p>
            </div>
          </div>

          <ChevronDown
            size={18}
            className={`shrink-0 text-slate-400 transition-transform duration-200 ${
              showJobDescription ? 'rotate-180 text-blue-600' : ''
            }`}
          />
        </button>

        {showJobDescription && (
          <div className="mt-4 border-t border-slate-200/80 pt-4">
            <textarea
              rows={5}
              maxLength={MAX_JD_LENGTH}
              value={jobDescription}
              onChange={e => setJobDescription(e.target.value)}
              placeholder="Paste the target role title, required tech stack, qualifications, and key responsibilities here..."
              className="w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
            <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
              <span>
                {jobDescription.length} / {MAX_JD_LENGTH} characters
              </span>
              {jobDescription && (
                <button
                  type="button"
                  onClick={() => setJobDescription('')}
                  className="font-medium text-slate-500 transition hover:text-rose-600"
                >
                  Clear JD
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {!file ? (
        <div className="mt-8 flex flex-col items-center gap-4">
          <Button className="w-full max-w-xs" onClick={chooseFile}>
            Choose PDF
          </Button>

          <p className="text-sm text-slate-500">PDF only • up to 5 MB</p>
        </div>
      ) : (
        <div className="mt-8 rounded-[1.75rem] border border-slate-200 bg-[#f8fafc] p-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="rounded-3xl bg-blue-50 p-3 text-blue-600">
                <FileText size={28} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">Selected file</p>
                <p className="text-base font-semibold text-slate-900">{file.name}</p>
              </div>
            </div>

            <button
              onClick={removeFile}
              className="rounded-full border border-slate-200 bg-white p-3 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            <Button className="w-full sm:w-auto" onClick={handleUpload} disabled={loading}>
              {loading
                ? 'Analyzing Resume...'
                : jobDescription.trim()
                  ? 'Analyze vs Job Description'
                  : 'Analyze Resume'}
            </Button>
          </div>
        </div>
      )}

      <input hidden ref={inputRef} type="file" accept=".pdf" onChange={handleFileChange} />
    </div>
  )
}

export default ResumeUploader
