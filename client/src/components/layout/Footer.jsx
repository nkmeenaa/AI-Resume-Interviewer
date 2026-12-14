import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'
import Container from '../ui/Container'
import useAuth from '../../hooks/useAuth'

const Footer = () => {
  const { token } = useAuth()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 bg-white py-14">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 text-slate-900">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-sm shadow-blue-500/20">
                <Sparkles size={18} />
              </span>
              <span className="text-xl font-bold tracking-tight">
                Interview<span className="text-blue-600">AI</span>
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              AI-powered resume analysis and mock interview coaching designed to help candidates
              prepare with clarity, confidence, and measurable feedback.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Platform
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <a href="#features" className="transition hover:text-blue-600">
                  Features
                </a>
              </li>
              <li>
                <a href="#workflow" className="transition hover:text-blue-600">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#testimonials" className="transition hover:text-blue-600">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#faq" className="transition hover:text-blue-600">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Account
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {token ? (
                <>
                  <li>
                    <Link to="/dashboard" className="transition hover:text-blue-600">
                      Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link to="/resume" className="transition hover:text-blue-600">
                      Resume Analyzer
                    </Link>
                  </li>
                  <li>
                    <Link to="/history" className="transition hover:text-blue-600">
                      Interview History
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link to="/login" className="transition hover:text-blue-600">
                      Sign In
                    </Link>
                  </li>
                  <li>
                    <Link to="/register" className="transition hover:text-blue-600">
                      Create Account
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {year} InterviewAI. All rights reserved.</p>
          <p>Built for smarter technical & behavioral interview prep.</p>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
