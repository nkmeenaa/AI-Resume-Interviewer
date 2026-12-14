const { generateJSON } = require('./geminiClient')

const buildEvaluationPrompt = (questions, context = {}) => {
  const {
    company = 'General',
    role = 'Software Engineer',
    difficulty = 'Medium',
    experience = 'Fresher',
    focus = 'Mixed',
    jobDescription = '',
  } = context

  const interviewText = questions
    .map(
      (question, index) => `
Question ${index + 1} [${question.category || 'General'}${question.topic ? ` • ${question.topic}` : ''} • ${question.difficulty || difficulty}]:
${question.question}

Candidate Answer:
${question.answer || '(No answer provided)'}
`
    )
    .join('\n--------------------------\n')

  const jdContext = String(jobDescription || '').trim()
    ? `\nTarget Job Description:\n"""\n${String(jobDescription).trim()}\n"""\n`
    : ''

  return `
You are a Bar-Raiser Senior Technical Interviewer evaluating a completed mock interview.

Interview Context:
- Target Company: ${company}
- Target Role: ${role}
- Experience Level: ${experience}
- Difficulty: ${difficulty}
- Focus: ${focus}
${jdContext}
Strict Evaluation Rubric:
- Grade answers honestly and objectively—do NOT inflate scores for vague, one-line, evasive, or irrelevant answers ("idk", "yes", "not sure", etc. should score 0–2/10).
- Reward specificity, technical accuracy, trade-offs, edge cases, concrete examples, and clear structure (e.g., STAR for behavioral).
- Calibrate expectations to "${experience}" experience and "${difficulty}" difficulty.
- For EVERY question, provide:
  1. "score" (0–10 integer/decimal)
  2. "feedback" (1–2 sentences explaining why it earned that score, referencing specifics from the candidate's answer)
  3. "improvement" (1 concrete sentence on what was missing or how to make the answer stronger)
  4. "idealAnswer" (a concise 2–3 sentence model answer showing what a strong candidate would cover)

Output Requirements (STRICT):
- Return ONLY valid JSON (no markdown, no \`\`\` code fences).
- Follow this exact schema:
{
  "overallScore": 0,
  "summary": "",
  "communication": 0,
  "technicalKnowledge": 0,
  "problemSolving": 0,
  "confidence": 0,
  "strengths": ["string"],
  "weaknesses": ["string"],
  "recommendations": ["string"],
  "studyTopics": ["string"],
  "hiringDecision": "Recommended",
  "questions": [
    {
      "score": 0,
      "feedback": "string",
      "improvement": "string",
      "idealAnswer": "string"
    }
  ]
}

Field Constraints:
1. "overallScore": integer 0–100 (should align with the average of per-question scores).
2. "communication", "technicalKnowledge", "problemSolving", "confidence": numbers 0–10.
3. "strengths": 4–5 concise points grounded in actual answers.
4. "weaknesses": 4–5 concise gaps grounded in actual answers.
5. "recommendations": 4–5 concrete, actionable next steps to improve before the real interview.
6. "studyTopics": 4–6 specific technical/behavioral topics to review based on weak spots.
7. "hiringDecision": strictly one of "Strong Hire", "Recommended", "Borderline", "Not Recommended".
8. "questions": array with EXACTLY ${questions.length} items in the exact same order as the questions below.

Interview Transcript:
${interviewText}
`.trim()
}

const evaluateInterviewAI = async (questions, context = {}) => {
  const prompt = buildEvaluationPrompt(questions, context)
  return await generateJSON(prompt)
}

module.exports = evaluateInterviewAI
module.exports.buildEvaluationPrompt = buildEvaluationPrompt
