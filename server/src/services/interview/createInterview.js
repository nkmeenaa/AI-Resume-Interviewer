const AppError = require('../../errors/AppError')
const resumeRepository = require('../../repositories/resumeRepository')
const interviewRepository = require('../../repositories/interviewRepository')
const generateInterviewQuestions = require('../ai/interviewAI')

const createInterview = async (userId, resumeId, settings = {}) => {
  const resume = await resumeRepository.getResumeById(resumeId)

  if (!resume) {
    throw new AppError('Resume not found.', 404)
  }

  if (resume.user.toString() !== userId.toString()) {
    throw new AppError('You are not authorized to use this resume.', 403)
  }

  if (resume.status !== 'completed') {
    throw new AppError('Resume has not been analyzed yet.', 400)
  }

  if (
    !resume.analysis ||
    resume.analysis.resumeScore === undefined ||
    resume.analysis.resumeScore === null
  ) {
    throw new AppError('Resume analysis data is missing.', 400)
  }

  const normalizedSettings = {
    company: String(settings.company || 'General').trim() || 'General',
    role: String(settings.role || 'Software Engineer').trim() || 'Software Engineer',
    difficulty: ['Easy', 'Medium', 'Hard'].includes(settings.difficulty)
      ? settings.difficulty
      : 'Medium',
    experience: String(settings.experience || 'Fresher').trim() || 'Fresher',
    focus: String(settings.focus || 'Mixed').trim() || 'Mixed',
    personality: String(settings.personality || 'Professional').trim() || 'Professional',
  }

  // Reuse an unfinished interview only if it matches the exact requested settings
  const activeInterview = await interviewRepository.findActiveInterviewByResume(userId, resumeId)
  if (
    activeInterview &&
    activeInterview.company === normalizedSettings.company &&
    activeInterview.role === normalizedSettings.role &&
    activeInterview.difficulty === normalizedSettings.difficulty &&
    activeInterview.experience === normalizedSettings.experience &&
    activeInterview.focus === normalizedSettings.focus &&
    activeInterview.personality === normalizedSettings.personality
  ) {
    return activeInterview
  }

  const aiResponse = await generateInterviewQuestions(resume.extractedText, {
    ...normalizedSettings,
    jobDescription: resume.jobDescription || '',
  })

  if (!aiResponse || !Array.isArray(aiResponse.questions) || aiResponse.questions.length === 0) {
    throw new AppError('AI failed to generate interview questions. Please try again.', 502)
  }

  const validQuestions = aiResponse.questions
    .filter(item => item && typeof item.question === 'string' && item.question.trim())
    .slice(0, 10)
    .map(item => ({
      question: item.question.trim(),
      category: String(item.category || normalizedSettings.focus || 'Technical').trim(),
      topic: String(item.topic || '').trim(),
      difficulty: ['Easy', 'Medium', 'Hard'].includes(item.difficulty)
        ? item.difficulty
        : normalizedSettings.difficulty,
    }))

  if (validQuestions.length === 0) {
    throw new AppError('AI returned invalid interview questions. Please try again.', 502)
  }

  const interview = await interviewRepository.createInterview({
    user: userId,
    resume: resumeId,
    ...normalizedSettings,
    questions: validQuestions,
    status: 'pending',
    startedAt: null,
    completedAt: null,
    durationInSeconds: 0,
  })

  return interview
}

module.exports = createInterview
