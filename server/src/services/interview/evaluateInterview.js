const interviewRepository = require('../../repositories/interviewRepository')
const AppError = require('../../errors/AppError')
const evaluateInterviewAI = require('../ai/evaluationAI')

const clamp = (value, min, max) => {
  const num = Number(value)
  if (Number.isNaN(num)) return min
  return Math.min(max, Math.max(min, num))
}

const cleanStringList = (arr, limit = 6) => {
  if (!Array.isArray(arr)) return []
  return arr
    .map(item => String(item || '').trim())
    .filter(Boolean)
    .slice(0, limit)
}

const evaluateInterview = async (userId, interviewId) => {
  const existingInterview = await interviewRepository.getOwnedInterview(userId, interviewId)

  if (!existingInterview) {
    throw new AppError('Interview not found.', 404)
  }

  if (existingInterview.status === 'completed') {
    return existingInterview
  }

  if (existingInterview.status === 'evaluating') {
    throw new AppError('Interview evaluation is already in progress.', 409)
  }

  const unanswered = existingInterview.questions.find(
    question => !question.answer || !question.answer.trim()
  )

  if (unanswered) {
    throw new AppError('Please answer all questions first.', 400)
  }

  const interview = await interviewRepository.startEvaluation(userId, interviewId)

  if (!interview) {
    throw new AppError('Interview evaluation is already in progress or completed.', 409)
  }

  try {
    const report = await evaluateInterviewAI(interview.questions, {
      company: interview.company,
      role: interview.role,
      difficulty: interview.difficulty,
      experience: interview.experience,
      focus: interview.focus,
      jobDescription: existingInterview.resume?.jobDescription || '',
    })

    if (Array.isArray(report.questions)) {
      report.questions.forEach((item, index) => {
        if (interview.questions[index] && item) {
          interview.questions[index].score = Number(clamp(item.score, 0, 10).toFixed(1))
          interview.questions[index].feedback = String(item.feedback || '').trim()
          interview.questions[index].improvement = String(item.improvement || '').trim()
          interview.questions[index].idealAnswer = String(item.idealAnswer || '').trim()
        }
      })
    }

    const questionScores = interview.questions.map(q => clamp(q.score, 0, 10))
    const computedAvgPct =
      questionScores.length > 0
        ? Math.round(
            (questionScores.reduce((sum, s) => sum + s, 0) / questionScores.length) * 10
          )
        : 0

    const rawOverall = Number(report.overallScore)
    interview.overallScore = Number.isNaN(rawOverall)
      ? computedAvgPct
      : Math.round(clamp(rawOverall, 0, 100))

    interview.report = {
      summary: String(report.summary || '').trim(),
      communication: Number(clamp(report.communication, 0, 10).toFixed(1)),
      technicalKnowledge: Number(clamp(report.technicalKnowledge, 0, 10).toFixed(1)),
      problemSolving: Number(clamp(report.problemSolving, 0, 10).toFixed(1)),
      confidence: Number(clamp(report.confidence, 0, 10).toFixed(1)),
      strengths: cleanStringList(report.strengths, 5),
      weaknesses: cleanStringList(report.weaknesses, 5),
      recommendations: cleanStringList(report.recommendations, 5),
      studyTopics: cleanStringList(report.studyTopics, 6),
      hiringDecision: String(report.hiringDecision || '').trim(),
    }

    interview.completedAt = new Date()
    interview.durationInSeconds = interview.startedAt
      ? Math.max(0, Math.floor((interview.completedAt - new Date(interview.startedAt)) / 1000))
      : 0
    interview.status = 'completed'

    await interviewRepository.saveInterview(interview)

    return interview
  } catch (error) {
    interview.status = 'failed'

    await interviewRepository.saveInterview(interview)

    throw error
  }
}

module.exports = evaluateInterview
