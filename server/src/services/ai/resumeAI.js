const { generateJSON } = require('./geminiClient')

const buildResumeAnalysisPrompt = (resumeText, jobDescription = '') => {
  const cleanJD = String(jobDescription || '').trim()
  const hasJD = cleanJD.length > 0

  const jdInstructions = hasJD
    ? `
Evaluation Mode: TARGETED JOB DESCRIPTION MATCH
Compare the candidate's resume directly against the Target Job Description below.
1. Score "jdMatchScore" (integer 0-100) strictly based on how well the resume satisfies the required skills, tools, experience level, domain knowledge, and core responsibilities in the Job Description.
2. Score "atsScore" (integer 0-100) based on ATS keyword alignment with the Job Description plus formatting/section clarity.
3. Score "resumeScore" (integer 0-100) based on overall impact, quantified achievements, clarity, structure, and role readiness.
4. In "detectedSkills", list concrete technical, domain, and soft skills found in the resume (prioritizing skills mentioned in the Job Description).
5. In "missingSkills", list specific high-priority skills, technologies, tools, or qualifications explicitly requested or strongly implied in the Job Description that are missing or underrepresented in the resume.
6. In "strengths", highlight exact alignments between the candidate's projects/experience and the Job Description requirements.
7. In "suggestions", provide 4-7 specific, actionable, honest recommendations to tailor this resume for the Job Description (e.g., reframing bullets with measurable outcomes, surfacing relevant coursework/projects, adding missing JD keywords where authentic—never advise fabricating experience).
8. In "summary" and "overallFeedback", give a concise executive assessment of candidate-to-role fit and top next steps.
`
    : `
Evaluation Mode: GENERAL ATS & TECHNICAL RECRUITER REVIEW
No specific job description was provided, so evaluate the resume against industry best practices.
1. Set "jdMatchScore" to null.
2. Score "atsScore" (integer 0-100) based on section structure, keyword clarity, standard headings, and ATS parseability.
3. Score "resumeScore" (integer 0-100) based on impact, quantified metrics, technical depth, clarity, and formatting.
4. In "detectedSkills", list concrete technical and professional skills found in the resume.
5. In "missingSkills", list high-value complementary skills, engineering practices, or measurable signal areas that would strengthen the candidate's profile.
6. In "strengths", list the strongest aspects of the resume.
7. In "suggestions", provide 4-7 specific, actionable recommendations ordered by priority ("High", "Medium", "Low").
8. In "summary" and "overallFeedback", give a clear recruiter-style assessment and next steps.
`

  const jdSection = hasJD
    ? `
Target Job Description:
"""
${cleanJD}
"""
`
    : ''

  return `
You are an expert ATS (Applicant Tracking System) evaluator and Senior Technical Recruiter.

Step 1 — Document Validation:
Determine whether the provided document is actually a professional resume or CV.
A valid resume normally contains most of: Name, Contact Information, Education, Skills, and Experience or Projects.
If the document is NOT a resume, return ONLY this JSON:
{
  "isResume": false,
  "message": "The uploaded PDF is not a resume. Please upload a valid resume in PDF format."
}

Step 2 — Resume Evaluation:
${jdInstructions}

Output Requirements (STRICT):
- Return ONLY valid JSON. Never include markdown, commentary, or \`\`\` code fences.
- Follow this exact JSON schema:
{
  "isResume": true,
  "resumeScore": 0,
  "atsScore": 0,
  "jdMatchScore": ${hasJD ? '0' : 'null'},
  "summary": "",
  "overallFeedback": "",
  "strengths": ["string"],
  "detectedSkills": ["string"],
  "missingSkills": ["string"],
  "suggestions": [
    {
      "title": "string",
      "description": "string",
      "priority": "High"
    }
  ]
}
- Every score must be an integer between 0 and 100 (or null for jdMatchScore when no Job Description is provided).
- "priority" must be strictly one of: "High", "Medium", "Low".
- Keep arrays concise and deduplicated (max ~15 items for detectedSkills, ~10 for missingSkills, ~6 for strengths).
${jdSection}
Resume Text:
"""
${resumeText}
"""
`.trim()
}

const analyzeResumeAI = async (resumeText, jobDescription = '') => {
  const prompt = buildResumeAnalysisPrompt(resumeText, jobDescription)
  return await generateJSON(prompt)
}

module.exports = analyzeResumeAI
module.exports.buildResumeAnalysisPrompt = buildResumeAnalysisPrompt
