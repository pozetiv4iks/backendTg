const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Default error
  let error = {
    success: false,
    error: 'Internal Server Error',
    message: err.message
  };

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map(val => val.message);
    error = {
      success: false,
      error: 'Validation Error',
      details: message
    };
    return res.status(400).json(error);
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const message = 'Duplicate field value entered';
    error = {
      success: false,
      error: 'Duplicate Error',
      message
    };
    return res.status(400).json(error);
  }

  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    const message = 'Resource not found';
    error = {
      success: false,
      error: 'Cast Error',
      message
    };
    return res.status(404).json(error);
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    const message = 'Invalid token';
    error = {
      success: false,
      error: 'Authentication Error',
      message
    };
    return res.status(401).json(error);
  }

  if (err.name === 'TokenExpiredError') {
    const message = 'Token expired';
    error = {
      success: false,
      error: 'Authentication Error',
      message
    };
    return res.status(401).json(error);
  }

  // Rate limit error
  if (err.status === 429) {
    error = {
      success: false,
      error: 'Too Many Requests',
      message: 'Rate limit exceeded'
    };
    return res.status(429).json(error);
  }

  // Default to 500 server error
  res.status(err.statusCode || 500).json(error);
};

module.exports = errorHandler;
