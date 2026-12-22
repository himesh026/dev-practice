// Type      : Backend Utility
// Date      : 2026-12-22
// ───────────────────────────────────────────────────────
const jwt = require('jsonwebtoken');

/**
 * Verifies a JSON Web Token from the request Authorization header
 * and optionally checks for required user roles.
 * 
 * @param {string|string[]} [requiredRoles] - Optional single role or array of roles required to access the route.
 * @returns {import('express').RequestHandler} Express middleware function.
 */
const authenticateToken = (requiredRoles) => {
  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;
      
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
        jwt.verify(token, secret, (err, decodedPayload) => {
          if (err) return reject(err);
          resolve(decodedPayload);
        });
      });

      req.user = decoded;

      if (requiredRoles) {
        const rolesArray = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles];
        const userRole = req.user?.role;

        if (!userRole || !rolesArray.includes(userRole)) {
          return res.status(403).json({
            error: 'Forbidden',
            message: 'Insufficient permissions to access this resource'
          });
        }
      }

      return next();
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        return res.status(401).json({
          error: 'Unauthorized',
          message: 'Access token has expired',
          expiredAt: error.expiredAt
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
