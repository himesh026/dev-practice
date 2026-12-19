// Type      : Backend Utility
// Date      : 2026-12-19
// ───────────────────────────────────────────────────────
const { Response } = require('express');

/**
 * Sends a standardized success response.
 * 
 * @param {Response} res - The Express response object.
 * @param {any} [data=null] - The payload data to return.
 * @param {string} [message='Success'] - A human-readable success message.
 * @param {number} [statusCode=200] - The HTTP status code.
 * @returns {Response} The Express response object.
 */
const success = (res, data = null, message = 'Success', statusCode = 200) => {
  if (!res || typeof res.status !== 'function') {
    throw new TypeError('Invalid Express response object provided to success formatter.');
  }

  const responsePayload = {
    success: true,
    message: typeof message === 'string' ? message : 'Success',
    data,
    timestamp: new Date().toISOString()
  };

  return res.status(statusCode).json(responsePayload);
};

/**
 * Sends a standardized error response.
 * 
 * @param {Response} res - The Express response object.
 * @param {string} [message='Internal Server Error'] - A human-readable error message.
 * @param {number} [statusCode=500] - The HTTP status code.
 * @param {any} [errors=null] - Detailed validation errors or debugging info.
 * @returns {Response} The Express response object.
 */
const error = (res, message = 'Internal Server Error', statusCode = 500, errors = null) => {
  if (!res || typeof res.status !== 'function') {
    throw new TypeError('Invalid Express response object provided to error formatter.');
  }

  const responsePayload = {
    success: false,
    message: typeof message === 'string' ? message : 'Internal Server Error',
    ...(errors !== null && { errors }),
    timestamp: new Date().toISOString()
  };

  return res.status(statusCode).json(responsePayload);
};

module.exports = {
  success,
  error
};
