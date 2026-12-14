import { Star } from 'lucide-react'
import Container from '../ui/Container'
import SectionTitle from '../ui/SectionTitle'
import GradientText from '../ui/GradientText'

const testimonials = [
  {
    name: 'Aarav Mehta',
    role: 'Full-Stack Developer',
    initials: 'AM',
    quote:
      'Uploading my resume and seeing the missing ATS keywords immediately changed how I framed my projects. The mock questions hit the exact architecture topics I got asked later.',
  },
  {
    name: 'Priya Sharma',
    role: 'Backend Engineer',
    initials: 'PS',
    quote:
      'The per-question breakdown showed me where my answers were too vague. Practicing three sessions pushed my score from 68% to 91% in a week.',
  },
  {
    name: 'Rohan Verma',
    role: 'Final-Year CS Student',
    initials: 'RV',
    quote:
      'Having my resume library, mock interviews, and performance chart all in one clean dashboard made daily placement prep feel structured instead of overwhelming.',
  },
]

const Testimonials = () => {
  return (
    <section id="testimonials" className="bg-[#f8fafc] py-20 sm:py-28">
      <Container>
        <SectionTitle
          badge="Candidate Stories"
          title={
            <>
              Built for candidates who <GradientText>prepare with intent</GradientText>
            </>
          }
          subtitle="See how structured resume insights and AI feedback help job seekers sharpen their answers."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map(item => (
            <div
              key={item.name}
              className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs"
            >
              <div>
                <div className="flex gap-1 text-amber-400">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={15} className="fill-amber-400" />
                  ))}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-slate-600">“{item.quote}”</p>
              </div>

              <div className="mt-7 flex items-center gap-3.5 border-t border-slate-100 pt-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Testimonials
