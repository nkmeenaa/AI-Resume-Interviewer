import { Link } from 'react-router-dom'

import AuthLayout from '../components/layout/AuthLayout'
import AuthCard from '../components/auth/AuthCard'
import LoginForm from '../components/auth/LoginForm'

const Login = () => {
  return (
    <AuthLayout maxWidth="max-w-md">
      <AuthCard
        title="Welcome back"
        subtitle="Sign in to access your resumes, mock interviews, and analytics."
      >
        <LoginForm />

        <p className="mt-6 text-center text-sm text-slate-600">
          Don&apos;t have an account?{' '}
          <Link
            to="/register"
            className="font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
          >
            Create an account
          </Link>
        </p>
      </AuthCard>
    </AuthLayout>
  )
}

export default Login
