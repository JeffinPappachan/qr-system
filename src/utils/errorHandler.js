/**
 * Centralized Error Handler
 */
class ErrorHandler {
  /**
   * Handle API errors with proper logging and response
   * @param {Error} error - The error object
   * @param {Object} req - Express request object
   * @param {Object} res - Express response object
   * @param {Function} next - Express next function
   */
  static handle(error, req, res, next) {
    const rawMessage = String(error?.message || 'Unknown error');

    console.error('Error occurred:', {
      message: rawMessage,
      stack: error?.stack,
      url: req.url,
      method: req.method,
      timestamp: new Date().toISOString()
    });

    // Don't expose tokens in error output.
    const sanitizedMessage = rawMessage.replace(/Bearer\s+[a-zA-Z0-9_-]+/gi, 'Bearer [REDACTED]');

    // Determine error status and message
    let statusCode = 500;
    let message = 'Internal server error';

    if (error?.name === 'ValidationError') {
      statusCode = 400;
      message = sanitizedMessage;
    } else if (error?.name === 'UnauthorizedError') {
      statusCode = 401;
      message = 'Authentication failed';
    } else if (sanitizedMessage.includes('CORS blocked')) {
      statusCode = 403;
      message = 'CORS origin not allowed';
    } else if (sanitizedMessage.includes('API failed')) {
      statusCode = 502;
      message = 'External service unavailable';
    } else if (sanitizedMessage.includes('File size')) {
      statusCode = 413;
      message = sanitizedMessage;
    } else if (sanitizedMessage.includes('Invalid file type')) {
      statusCode = 400;
      message = sanitizedMessage;
    }

    const isProduction = process.env.NODE_ENV === 'production';
    const responseMessage = isProduction && statusCode >= 500 ? 'Internal server error' : message;

    res.status(statusCode).json({
      success: false,
      error: {
        message: responseMessage,
        type: error?.name || 'UnknownError',
        timestamp: new Date().toISOString()
      }
    });
  }

  /**
   * Create validation error
   * @param {string} message - Error message
   * @returns {Error} - Validation error
   */
  static createValidationError(message) {
    const error = new Error(message);
    error.name = 'ValidationError';
    return error;
  }

  /**
   * Create API error
   * @param {string} message - Error message
   * @returns {Error} - API error
   */
  static createAPIError(message) {
    const error = new Error(message);
    error.name = 'APIError';
    return error;
  }
}

module.exports = ErrorHandler;
