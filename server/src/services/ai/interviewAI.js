const { generateJSON } = require('./geminiClient')

const buildInterviewQuestionsPrompt = (resumeText, settings = {}) => {
  const {
    company = 'General',
    role = 'Software Engineer',
    difficulty = 'Medium',
    experience = 'Fresher',
    focus = 'Mixed',
    personality = 'Professional',
    jobDescription = '',
  } = settings

  const cleanJD = String(jobDescription || '').trim()
  const jdBlock = cleanJD
    ? `
Target Job Description:
"""
${cleanJD}
"""
`
    : ''

  return `
You are a Senior Technical Interviewer conducting a realistic, structured mock interview.

Interview Configuration:
- Target Company: ${company}
- Target Role: ${role}
- Candidate Experience Level: ${experience}
- Overall Difficulty: ${difficulty}
- Interview Focus: ${focus}
- Interviewer Style/Personality: ${personality}
${jdBlock}
Candidate Resume:
"""
${resumeText}
"""

Question Design Rules (STRICT):
1. Generate EXACTLY 10 distinct, realistic interview questions tailored to the candidate's actual resume${cleanJD ? ' and the Target Job Description' : ''}.
2. Follow a realistic interview progression:
   - Questions 1–2: Warm-up & background / role motivation.
   - Questions 3–5: Deep-dive into specific projects, tools, and decisions mentioned in the candidate's resume (reference real project names/technologies from the resume when present).
   - Questions 6–8: Core ${focus} problem-solving, implementation trade-offs, debugging, DSA, or system design matched to "${difficulty}" difficulty and "${experience}" experience.
   - Questions 9–10: Real-world scenario, edge cases, scalability/ownership, or behavioral situational judgment.
3. Respect Interview Focus:
   - "Technical": focus heavily on engineering depth, stack internals, architecture, and trade-offs.
   - "HR": focus on behavioral STAR scenarios, teamwork, conflict resolution, and ownership.
   - "Projects": focus heavily on architecture, design choices, challenges, and metrics of the candidate's projects.
   - "DSA": include algorithmic thinking, time/space complexity, and data structure trade-offs.
   - "System Design": focus on API design, databases, caching, bottlenecks, and scalability.
   - "Mixed": balance technical, project deep-dives, and behavioral questions.
4. Reflect Interviewer Personality ("${personality}") in tone (e.g., "Friendly" = encouraging phrasing, "Strict" = probing & direct follow-ups, "Professional" = clear & neutral).
5. Avoid generic textbook trivia ("What is React?")—ask applied, contextual questions ("In your <Project>, how did you handle...").
6. Return ONLY valid JSON (no markdown, no code fences, no extra text).

Exact JSON Output Format:
{
  "questions": [
    {
      "question": "Clear, specific interview question text",
      "category": "Warm-up | Project Deep Dive | Technical | System Design | DSA | Behavioral",
      "topic": "Short 1-3 word topic label (e.g. REST APIs, Caching, Ownership)",
      "difficulty": "Easy | Medium | Hard"
    }
  ]
}
`.trim()
}

const generateInterviewQuestions = async (resumeText, settings = {}) => {
  const prompt = buildInterviewQuestionsPrompt(resumeText, settings)
  return await generateJSON(prompt)
}

module.exports = generateInterviewQuestions
module.exports.buildInterviewQuestionsPrompt = buildInterviewQuestionsPrompt
