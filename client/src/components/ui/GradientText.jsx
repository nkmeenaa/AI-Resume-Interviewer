const GradientText = ({ children, className = '' }) => {
  return (
    <span
      className={`bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  )
}

export default GradientText
