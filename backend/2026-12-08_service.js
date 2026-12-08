// Type      : Backend Utility
// Date      : 2026-12-08
// ───────────────────────────────────────────────────────
const jwt = require('jsonwebtoken');

/**
 * Generates an Express middleware for JWT authentication and optional role-based authorization.
 * 
 * @param {Object} [options={}] - Configuration options for the middleware.
 * @param {string} [options.secretKey=process.env.JWT_SECRET] - The secret key or public key to verify the JWT.
 * @param {string|string[]} [options.allowedRoles] - Single role or array of roles permitted to access the route.
 * @returns {import('express').RequestHandler} Express middleware function.
 */
const authenticateToken = (options = {}) => {
  const secretKey = options.secretKey || process.env.JWT_SECRET;

  if (!secretKey) {
    throw new Error('JWT authentication middleware requires a valid secret key.');
  }

  return async (req, res, next) => {
    try {
      const authHeader = req.headers?.authorization;

      if (!authHeader || typeof authHeader !== 'string') {
        return res.status(401).json({
          success: false,
          error: 'Access denied. Authorization header is missing or malformed.'
        });
      }

      const [bearer, token] = authHeader.split(' ');

      if (bearer !== 'Bearer' || !token) {
        return res.status(401).json({
          success: false,
          error: 'Access denied. Invalid authorization format. Use "Bearer <token>".'
        });
      }

      let decoded;
      try {
        decoded = jwt.verify(token, secretKey);
      } catch (err) {
        const message = err.name === 'TokenExpiredError' 
          ? 'Token has expired.' 
          : 'Invalid token signature or payload.';
        
        return res.status(401).json({
          success: false,
          error: message
        });
      }

      req.user = decoded;

      if (options.allowedRoles) {
        const roles = Array.isArray(options.allowedRoles) 
          ? options.allowedRoles 
          : [options.allowedRoles];
        
        const userRole = req.user?.role;

        if (!userRole || !roles.includes(userRole)) {
          return res.status(403).json({
            success: false,
            error: 'Forbidden. You do not have the required permissions to access this resource.'
          });
        }
      }

      return next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        error: 'Internal server error during authentication.'
      });
    }
  };
};

module.exports = authenticateToken;
