import useAuth from '../../hooks/useAuth'

const WelcomeCard = () => {
  const { user } = useAuth()

  return (
    <div className="mb-8 rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 p-8 text-white shadow-lg shadow-blue-500/20">
      <h1 className="text-4xl font-bold">Welcome back, {user?.firstName}</h1>
      <p className="mt-3 text-blue-50">Ready to ace your next interview?</p>
    </div>
  )
}

export default WelcomeCard
