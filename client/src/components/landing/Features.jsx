import { motion } from 'framer-motion'
import {
  BarChart3,
  BrainCircuit,
  FileSearch,
  MessageSquareCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import Container from '../ui/Container'
import SectionTitle from '../ui/SectionTitle'
import GradientText from '../ui/GradientText'

const features = [
  {
    icon: FileSearch,
    title: 'Instant PDF Resume Analysis',
    description:
      'Upload your PDF resume to extract skills, evaluate formatting, and receive an ATS compatibility score in seconds.',
    accent: 'text-blue-600 bg-blue-50 border-blue-200',
  },
  {
    icon: Target,
    title: 'Keyword & Gap Detection',
    description:
      'Spot missing high-impact keywords and receive actionable tips to strengthen your bullet points before applying.',
    accent: 'text-cyan-700 bg-cyan-50 border-cyan-200',
  },
  {
    icon: BrainCircuit,
    title: 'Resume-Tailored Questions',
    description:
      'Practice technical, project-deep-dive, and behavioral questions generated directly from your uploaded resume.',
    accent: 'text-sky-600 bg-sky-50 border-sky-200',
  },
  {
    icon: MessageSquareCheck,
    title: 'AI Answer Evaluation',
    description:
      'Get structured feedback on each answer including strengths, blind spots, and concrete improvement suggestions.',
    accent: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  },
  {
    icon: BarChart3,
    title: 'Performance Trend Tracking',
    description:
      'Monitor your interview scores over time across sessions to see measurable growth on your personal dashboard.',
    accent: 'text-amber-700 bg-amber-50 border-amber-200',
  },
  {
    icon: Sparkles,
    title: 'Actionable Topic Roadmaps',
    description:
      'Every completed interview generates recommended topics to study next so your prep stays focused and efficient.',
    accent: 'text-rose-600 bg-rose-50 border-rose-200',
  },
]

const Features = () => {
  return (
    <section id="features" className="bg-[#f8fafc] py-20 sm:py-28">
      <Container>
        <SectionTitle
          badge="Platform Capabilities"
          title={
            <>
              Everything you need to <GradientText>ace your next interview</GradientText>
            </>
          }
          subtitle="From resume optimization to realistic mock interviews and score breakdowns, every step works together seamlessly."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg hover:shadow-slate-200/70"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${feature.accent}`}
                >
                  <Icon size={22} />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-900">{feature.title}</h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default Features
