import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Loader2 } from 'lucide-react'

import DashboardLayout from '../components/layout/DashboardLayout'
import InterviewHeader from '../components/interview/InterviewHeader'
import InterviewProgress from '../components/interview/InterviewProgress'
import QuestionCard from '../components/interview/QuestionCard'
import AnswerBox from '../components/interview/AnswerBox'
import FinishInterview from '../components/interview/FinishInterview'
import QuestionNavigator from '../components/interview/QuestionNavigator'

import { getInterview, startInterview, submitAnswer } from '../services/interviewService'

const Interview = () => {
  const { interviewId } = useParams()
  const navigate = useNavigate()

  const [startedAt, setStartedAt] = useState(null)
  const [elapsedTime, setElapsedTime] = useState(0)
  const [interview, setInterview] = useState(null)
  const [loading, setLoading] = useState(true)
  const [savingAnswer, setSavingAnswer] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answer, setAnswer] = useState('')
  const [finished, setFinished] = useState(false)

  // Save modified draft automatically when jumping between questions
  const handleQuestionChange = async index => {
    if (savingAnswer || !interview?.questions?.[index]) return

    const savedAnswer = interview.questions[currentQuestion]?.answer || ''
    const trimmedCurrent = answer.trim()

    if (trimmedCurrent && trimmedCurrent !== savedAnswer.trim()) {
      try {
        setSavingAnswer(true)
        const response = await submitAnswer(interviewId, currentQuestion, trimmedCurrent)
        const updated = response.data
        setInterview(updated)
        setCurrentQuestion(index)
        setAnswer(updated.questions[index]?.answer || '')
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to save current answer.')
      } finally {
        setSavingAnswer(false)
      }
      return
    }

    setCurrentQuestion(index)
    setAnswer(interview.questions[index].answer || '')
  }

  useEffect(() => {
    if (!startedAt) return

    const updateTimer = () => {
      const seconds = Math.max(0, Math.floor((Date.now() - startedAt.getTime()) / 1000))
      setElapsedTime(seconds)
    }

    updateTimer()
    const interval = setInterval(updateTimer, 1000)
    return () => clearInterval(interval)
  }, [startedAt])

  useEffect(() => {
    const fetchInterview = async () => {
      try {
        const response = await getInterview(interviewId)
        let interviewData = response.data

        if (interviewData.status === 'completed') {
          navigate(`/report/${interviewId}`, { replace: true })
          return
        }

        if (interviewData.status === 'evaluating') {
          toast('Interview evaluation is already in progress.')
          navigate('/history', { replace: true })
          return
        }

        if (interviewData.status === 'pending' && !interviewData.startedAt) {
          const startedRes = await startInterview(interviewId)
          interviewData = startedRes.data
        }

        setInterview(interviewData)

        if (interviewData.startedAt) {
          setStartedAt(new Date(interviewData.startedAt))
        }

        const questions = interviewData.questions || []
        const firstUnansweredIndex = questions.findIndex(question => !question.answer?.trim())

        if (questions.length > 0 && firstUnansweredIndex === -1) {
          setFinished(true)
        } else if (questions.length > 0) {
          setCurrentQuestion(firstUnansweredIndex)
          setAnswer(questions[firstUnansweredIndex].answer || '')
        }
      } catch (error) {
        toast.error(error.response?.data?.message || 'Failed to load interview.')
      } finally {
        setLoading(false)
      }
    }

    fetchInterview()
  }, [interviewId, navigate])

  const handleNext = async () => {
    if (savingAnswer) return

    if (!answer.trim()) {
      toast.error('Please answer the question first.')
      return
    }

    try {
      setSavingAnswer(true)
      const response = await submitAnswer(interviewId, currentQuestion, answer.trim())
      const updatedInterview = response.data
      setInterview(updatedInterview)

      if (updatedInterview.startedAt && !startedAt) {
        setStartedAt(new Date(updatedInterview.startedAt))
      }

      if (currentQuestion === updatedInterview.questions.length - 1) {
        setFinished(true)
        return
      }

      const nextQuestion = currentQuestion + 1
      setCurrentQuestion(nextQuestion)
      setAnswer(updatedInterview.questions[nextQuestion]?.answer || '')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save answer.')
    } finally {
      setSavingAnswer(false)
    }
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <h1 className="text-2xl font-semibold text-slate-600">Loading Interview...</h1>
        </div>
      </DashboardLayout>
    )
  }

  if (!interview || !interview.questions?.length) {
    return (
      <DashboardLayout>
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
          <h1 className="text-2xl font-semibold text-rose-600">Interview not found.</h1>
          <button
            onClick={() => navigate('/history')}
            className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Go to History
          </button>
        </div>
      </DashboardLayout>
    )
  }

  if (finished) {
    return (
      <DashboardLayout>
        <FinishInterview
          answers={interview.questions}
          interviewId={interviewId}
          onReviewAnswers={targetIndex => {
            const idx = typeof targetIndex === 'number' ? targetIndex : currentQuestion
            setFinished(false)
            setCurrentQuestion(idx)
            setAnswer(interview.questions[idx]?.answer || '')
          }}
        />
      </DashboardLayout>
    )
  }

  const activeQuestion = interview.questions[currentQuestion]

  return (
    <DashboardLayout>
      <div className="mb-6 flex items-center justify-between gap-4">
        <InterviewHeader />

        <div className="rounded-xl border border-slate-200 bg-white px-5 py-3 shadow-2xs">
          <p className="text-sm text-slate-500">Elapsed Time</p>
          <h2 className="text-xl font-bold text-blue-600">
            {Math.floor(elapsedTime / 60)}:{String(elapsedTime % 60).padStart(2, '0')}
          </h2>
        </div>
      </div>

      <InterviewProgress current={currentQuestion + 1} total={interview.questions.length} />

      <QuestionCard
        question={activeQuestion?.question}
        questionNumber={currentQuestion + 1}
        totalQuestions={interview.questions.length}
        category={activeQuestion?.category}
        topic={activeQuestion?.topic}
        difficulty={activeQuestion?.difficulty}
      />

      <QuestionNavigator
        questions={interview.questions}
        currentQuestion={currentQuestion}
        onQuestionChange={handleQuestionChange}
      />

      <AnswerBox
        answer={answer}
        setAnswer={setAnswer}
        category={activeQuestion?.category}
        disabled={savingAnswer}
      />

      <div className="mt-8 flex justify-between">
        <button
          onClick={() => handleQuestionChange(currentQuestion - 1)}
          disabled={currentQuestion === 0 || savingAnswer}
          className="rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
        >
          Previous
        </button>

        <button
          onClick={handleNext}
          disabled={savingAnswer}
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
        >
          {savingAnswer ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Saving...
            </>
          ) : currentQuestion === interview.questions.length - 1 ? (
            'Finish Interview'
          ) : (
            'Next'
          )}
        </button>
      </div>
    </DashboardLayout>
  )
}

export default Interview
