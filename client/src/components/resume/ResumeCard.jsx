import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, PlayCircle, Trash2, FileText } from 'lucide-react'
import toast from 'react-hot-toast'

import Button from '../ui/Button'
import { deleteResume } from '../../services/resumeService'

const ResumeCard = ({ resume, refreshResumes }) => {
  const navigate = useNavigate()
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    if (!window.confirm('Delete this resume?')) return

    try {
      setDeleting(true)
      const response = await deleteResume(resume._id)
      toast.success(response.message)
      refreshResumes()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Delete failed.')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="rounded-2xl bg-blue-50 p-3 text-blue-600">
            <FileText size={28} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-900">{resume.originalName}</h2>
            <p className="text-sm text-slate-600">Resume Score: {resume.analysis.resumeScore}%</p>
            <p className="text-sm text-slate-500">ATS Score: {resume.analysis.atsScore}%</p>
          </div>
        </div>

        <div className="flex gap-2.5">
          <Button onClick={() => navigate(`/resume/${resume._id}`)} variant="secondary">
            <Eye size={16} />
            View
          </Button>

          <Button onClick={() => navigate(`/interview/setup/${resume._id}`)}>
            <PlayCircle size={16} />
            Start
          </Button>

          <button
            onClick={handleDelete}
            disabled={deleting}
            className="rounded-xl border border-rose-200 bg-rose-50 px-4 text-rose-600 transition hover:bg-rose-600 hover:text-white disabled:opacity-60"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResumeCard
