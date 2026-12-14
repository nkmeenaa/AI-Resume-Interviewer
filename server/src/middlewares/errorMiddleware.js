module.exports = (err, req, res, next) => {
  let statusCode = err.statusCode || 500
  let message = err.message || 'Something went wrong. Please try again later.'

  if (err.name === 'JsonWebTokenError') {
    statusCode = 401
    message = 'Invalid authentication token. Please log in again.'
  } else if (err.name === 'TokenExpiredError') {
    statusCode = 401
    message = 'Your session has expired. Please log in again.'
  } else if (err.name === 'ValidationError') {
    statusCode = 400
    message = Object.values(err.errors)
      .map(item => item.message)
      .join(' ')
  } else if (err.name === 'CastError') {
    statusCode = 400
    message = 'Invalid resource identifier.'
  } else if (err.code === 11000) {
    statusCode = 409
    const duplicateField = Object.keys(err.keyPattern || {})[0] || 'Field'
    message = `${duplicateField.charAt(0).toUpperCase() + duplicateField.slice(1)} already exists.`
  }

  const isProduction = process.env.NODE_ENV === 'production'

  if (!isProduction) {
    console.error(err)
  } else if (statusCode >= 500) {
    console.error(`[${statusCode}] ${err.message}`)
  }

  if (statusCode >= 500 && !err.statusCode) {
    message = 'Something went wrong. Please try again later.'
  }

  res.status(statusCode).json({
    success: false,
    status: err.status || (statusCode >= 500 ? 'error' : 'fail'),
    message,
  })
}
