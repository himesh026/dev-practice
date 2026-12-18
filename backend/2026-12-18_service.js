// Type      : Backend Utility
// Date      : 2026-12-18
// ───────────────────────────────────────────────────────
const { STATUS_CODES } = require('node:http');

/**
 * Wraps an asynchronous Express route handler to automatically catch rejections
 * and forward them to the Express error-handling middleware.
 * 
 * @param {Function} fn - The asynchronous Express middleware/route handler function.
 * @returns {Function} Express middleware function with automatic error catching.
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch((err) => {
      if (res.headersSent) {
        return next(err);
      }
      return next(err);
    });
  };
};

/**
 * Global Express error handling middleware for centralized error response formatting.
 * Handles operational errors, database errors, validation failures, and unknown exceptions.
 * 
 * @param {Error} err - The error object passed through the Express next function.
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware function.
 * @returns {void}
 */
const globalErrorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || 'Internal Server Error';

  if (err.name === 'CastError') {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  } else if (err.code === 11000) {
    statusCode = 409;
    const value = err.keyValue ? Object.values(err.keyValue)[0] : 'Duplicate value';
    message = `Duplicate field value:
