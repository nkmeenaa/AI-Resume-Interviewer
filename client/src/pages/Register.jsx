import { Link } from 'react-router-dom'

import AuthLayout from '../components/layout/AuthLayout'
import AuthCard from '../components/auth/AuthCard'
import RegisterForm from '../components/auth/RegisterForm'

const Register = () => {
  return (
    <AuthLayout maxWidth="max-w-lg">
      <AuthCard
        title="Create your account"
        subtitle="Start analyzing resumes and practicing AI interviews in minutes."
      >
        <RegisterForm />

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-blue-600 transition hover:text-blue-700 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </AuthCard>
    </AuthLayout>
  )
}

export default Register
