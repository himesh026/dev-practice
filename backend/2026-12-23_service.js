// Type      : Backend Utility
// Date      : 2026-12-23
// ───────────────────────────────────────────────────────
const jwt = require('jsonwebtoken');

/**
 * Verifies a JWT from the Authorization header and optionally checks user roles.
 * 
 * @param {string} [requiredRole] - Optional role required to access the route.
 * @returns {import('express').RequestHandler} Express middleware function.
 */
const authenticateToken = (requiredRole) => {
  return async (req, res, next) => {
    try {
      const authHeader = req.headers?.authorization;
      
      if (!authHeader?.startsWith('Bearer ')) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Access token missing or malformed'
        });
      }

      const token = authHeader.split(' ')[1];
      
      if (!token) {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Access token not provided'
        });
      }

      const secret = process.env.JWT_SECRET;
      
      if (!secret) {
        throw new Error('JWT_SECRET environment variable is not defined');
      }

      const decoded = await new Promise((resolve, reject) => {
        jwt.verify(token, secret, (err, payload) => {
          if (err) return reject(err);
          resolve(payload);
        });
      });

      req.user = decoded;

      if (requiredRole && req.user.role !== requiredRole) {
        return res.status(403).json({
          error: 'Forbidden',
          message: 'Insufficient permissions to access this resource'
        });
      }

      return next();
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Access token has expired'
        });
      }

      if (error.name === 'JsonWebTokenError') {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Invalid access token'
        });
      }

      return res.status(500).json({
        error: 'Internal Server Error',
        message: 'An error occurred during authentication'
      });
    }
  };
};

module.exports = {
  authenticateToken
};
