import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Clock, FileText, Brain, ShieldCheck, ArrowRight, Loader2 } from 'lucide-react'
import toast from 'react-hot-toast'

import DashboardLayout from '../components/layout/DashboardLayout'
import { getInterview, startInterview } from '../services/interviewService'

const InterviewInstructions = () => {
  const { interviewId } = useParams()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)
  const [starting, setStarting] = useState(false)
  const [interview, setInterview] = useState(null)

  const handleStart = async () => {
    if (starting) return

    try {
      setStarting(true)
      await startInterview(interviewId)
      navigate(`/interview/${interviewId}`)
    } catch (error) {
      console.error('Start Interview Error:', error)
      toast.error(error.response?.data?.message || 'Failed to start interview.')
    } finally {
      setStarting(false)
    }
  }

  useEffect(() => {
    const fetchInterview = async () => {
      try {
        const response = await getInterview(interviewId)
        const data = response.data

        if (data?.status === 'completed') {
          navigate(`/report/${interviewId}`, { replace: true })
          return
        }

        setInterview(data)
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load interview.')
      } finally {
        setLoading(false)
      }
    }

    fetchInterview()
  }, [interviewId, navigate])

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[70vh] items-center justify-center">
          <h1 className="text-2xl font-semibold text-slate-600">Preparing Interview...</h1>
        </div>
      </DashboardLayout>
    )
  }

  if (!interview) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4 text-center">
          <h1 className="text-2xl font-semibold text-rose-600">Interview not found.</h1>
          <button
            onClick={() => navigate('/resume')}
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Back to Resumes
          </button>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-5xl">
        <div className="rounded-3xl border border-slate-200/90 bg-white p-8 shadow-xs sm:p-10">
          <h1 className="text-4xl font-bold text-slate-900">AI Mock Interview</h1>
          <p className="mt-4 text-slate-600">
            Read the instructions carefully before starting your interview.
          </p>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div className="space-y-6">
              <Instruction
                icon={<Brain size={22} />}
                title="AI Generated Questions"
                description="Questions are generated from your uploaded resume."
              />

              <Instruction
                icon={<Clock size={22} />}
                title="Estimated Time"
                description="20 - 25 Minutes"
              />

              <Instruction
                icon={<FileText size={22} />}
                title="Questions"
                description={`${interview.questions?.length || 0} Questions`}
              />

              <Instruction
                icon={<ShieldCheck size={22} />}
                title="Automatic Saving"
                description="Every answer is stored securely."
              />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-8">
              <h2 className="text-2xl font-semibold text-slate-900">Interview Rules</h2>

              <ul className="mt-6 space-y-4 text-slate-600">
                <li>✔ Read every question carefully.</li>
                <li>✔ Answer honestly.</li>
                <li>✔ Don&apos;t refresh the page.</li>
                <li>✔ Complete all questions.</li>
                <li>✔ Timer starts after clicking Start.</li>
                <li>✔ AI evaluates every answer.</li>
              </ul>

              <button
                onClick={handleStart}
                disabled={starting}
                className="mt-10 flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 py-4 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
              >
                {starting ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    Starting Interview...
                  </>
                ) : (
                  <>
                    Start Interview
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

const Instruction = ({ icon, title, description }) => {
  return (
    <div className="flex gap-5 rounded-2xl border border-slate-200 bg-[#f8fafc] p-6">
      <div className="text-blue-600">{icon}</div>

      <div>
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-1 text-slate-600">{description}</p>
      </div>
    </div>
  )
}

export default InterviewInstructions
