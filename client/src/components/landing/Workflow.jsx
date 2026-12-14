import { FileUp, SlidersHorizontal, Mic, Award } from 'lucide-react'
import Container from '../ui/Container'
import SectionTitle from '../ui/SectionTitle'
import GradientText from '../ui/GradientText'

const steps = [
  {
    number: '01',
    icon: FileUp,
    title: 'Upload Your Resume',
    description:
      'Drop in your PDF resume to get an instant ATS score, matched keywords, and tailored improvement suggestions.',
  },
  {
    number: '02',
    icon: SlidersHorizontal,
    title: 'Configure Your Interview',
    description:
      'Choose your target role, difficulty level, and focus areas so the AI builds a realistic session around your background.',
  },
  {
    number: '03',
    icon: Mic,
    title: 'Complete Mock Questions',
    description:
      'Work through structured interview questions at your own pace with clear navigation and progress tracking.',
  },
  {
    number: '04',
    icon: Award,
    title: 'Review Your Report',
    description:
      'Unlock per-question feedback, overall readiness score, strengths, weaknesses, and recommended study topics.',
  },
]

const Workflow = () => {
  return (
    <section id="workflow" className="border-y border-slate-200/80 bg-white py-20 sm:py-28">
      <Container>
        <SectionTitle
          badge="How It Works"
          title={
            <>
              From resume upload to <GradientText>interview confidence</GradientText>
            </>
          }
          subtitle="Four straightforward steps to diagnose your resume, practice realistic questions, and level up faster."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(step => {
            const Icon = step.icon

            return (
              <div
                key={step.number}
                className="relative flex flex-col rounded-3xl border border-slate-200/90 bg-[#f8fafc] p-7 transition hover:border-blue-300 hover:bg-white hover:shadow-md hover:shadow-slate-200/60"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                    <Icon size={22} />
                  </div>
                  <span className="text-2xl font-bold tracking-tight text-slate-300">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-semibold text-slate-900">{step.title}</h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default Workflow
