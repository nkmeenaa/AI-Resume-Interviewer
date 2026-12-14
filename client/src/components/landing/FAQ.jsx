import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Container from '../ui/Container'
import SectionTitle from '../ui/SectionTitle'
import GradientText from '../ui/GradientText'

const faqs = [
  {
    question: 'How does the AI resume analysis work?',
    answer:
      'Upload a PDF resume from your dashboard. Our parser extracts your experience and skills, evaluates ATS readiness, highlights matched and missing keywords, and gives specific improvement tips.',
  },
  {
    question: 'Are the interview questions customized to my background?',
    answer:
      'Yes. Once your resume is analyzed, you can launch an interview tailored to the projects, technologies, and role expectations extracted from your resume.',
  },
  {
    question: 'What kind of feedback do I receive after an interview?',
    answer:
      'Every completed session generates an overall score, question-by-question review, key strengths, areas for improvement, and recommended study topics.',
  },
  {
    question: 'Can I revisit past resumes and interview reports?',
    answer:
      'Yes. All your uploaded resumes live in your Resume Library and every completed interview is saved in your History so you can track improvement over time.',
  },
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="border-t border-slate-200/80 bg-white py-20 sm:py-28">
      <Container>
        <SectionTitle
          badge="FAQ"
          title={
            <>
              Frequently asked <GradientText>questions</GradientText>
            </>
          }
          subtitle="Quick answers about resume parsing, AI interviews, and tracking your progress."
        />

        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIndex === idx

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-[#f8fafc] transition hover:border-slate-300"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-base font-semibold text-slate-900">{item.question}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-200/80 bg-white px-6 py-4 text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default FAQ
