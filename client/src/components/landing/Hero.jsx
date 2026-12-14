import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Play, Sparkles } from 'lucide-react'
import Button from '../ui/Button'
import Container from '../ui/Container'
import Badge from '../ui/Badge'
import GradientText from '../ui/GradientText'
import HeroDashboard from './HeroDashboard'
import useAuth from '../../hooks/useAuth'

const highlights = [
  'Instant PDF Resume ATS Score',
  'Role & Resume-Tailored Questions',
  'Detailed AI Feedback Reports',
]

const Hero = () => {
  const { token } = useAuth()

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#f8fafc] to-[#f1f5f9]/70 py-16 sm:py-24 lg:py-28">
      {/* Subtle snow-grid & sky glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-80" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-sky-200/45 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[420px] rounded-full bg-blue-100/50 blur-[110px]"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge>
              <Sparkles size={14} className="text-blue-600" />
              AI-Powered Interview Platform
            </Badge>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.12]">
              Practice Smarter.
              <br />
              <GradientText>Interview Better.</GradientText>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Upload your resume to uncover ATS keyword gaps, practice AI-generated technical and
              behavioral interviews tailored to your experience, and track your score growth over
              time.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link to={token ? '/dashboard' : '/register'}>
                <Button variant="primary" size="lg" className="w-full sm:w-auto">
                  {token ? 'Open Dashboard' : 'Start Free Practice'}
                  <ArrowRight size={18} />
                </Button>
              </Link>

              <a href="#workflow">
                <Button variant="outline" size="lg" className="w-full bg-white sm:w-auto">
                  <Play size={16} className="text-blue-600" />
                  See How It Works
                </Button>
              </a>
            </div>

            {/* Trust Highlights */}
            <ul className="mt-9 flex flex-col gap-3 text-sm text-slate-600 sm:flex-row sm:flex-wrap sm:gap-x-6">
              {highlights.map(item => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Preview Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
          >
            <HeroDashboard />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default Hero
