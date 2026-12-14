import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import useAuth from '../../hooks/useAuth'

const CTA = () => {
  const { token } = useAuth()

  return (
    <section className="bg-[#f8fafc] py-20 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-blue-200/80 bg-gradient-to-br from-sky-50 via-white to-blue-50/70 p-8 text-center shadow-xl shadow-slate-200/70 sm:p-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-sky-200/50 blur-3xl"
          />

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-2xs">
              <Sparkles size={14} />
              Ready in under 60 seconds
            </span>

            <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Turn your next interview into your strongest one.
            </h2>

            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Create your account, upload your resume, and start practicing AI-tailored questions
              with instant scoring today.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
              {token ? (
                <Link to="/dashboard">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto">
                    Go to Dashboard
                    <ArrowRight size={18} />
                  </Button>
                </Link>
              ) : (
                <>
                  <Link to="/register">
                    <Button variant="primary" size="lg" className="w-full sm:w-auto">
                      Create Free Account
                      <ArrowRight size={18} />
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                      Sign In
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default CTA
