// Type      : Backend Utility
// Date      : 2027-01-01
// ───────────────────────────────────────────────────────
const rateLimit = (options = {}) => {
  const windowMs = options.windowMs ?? 15 * 60 * 1000;
  const maxRequests = options.maxRequests ?? 100;
  const message = options.message ?? 'Too many requests, please try again later.';
  const hits = new Map();
  const cleanupInterval = setInterval(() => {
    const now = Date.now();
    for (const [ip, data] of hits.entries()) {
      if (now > data.resetTime) {
        hits.delete(ip);
      }
    }
  }, windowMs);
  if (typeof cleanupInterval.unref === 'function') {
    cleanupInterval.unref();
  }
  return async (req, res, next) => {
    try {
      const ip = req.ip || req.connection?.remoteAddress || 'unknown';
      const now = Date.now();
      let record = hits.get(ip);
      if (!record || now > record.resetTime) {
        record = {
          count: 0,
          resetTime: now + windowMs
        };
        hits.set(ip, record);
      }
      record.count += 1;
      const remaining = Math.max(0, maxRequests - record.count);
      res.setHeader('X-RateLimit-Limit', maxRequests);
      res.setHeader('X-RateLimit-Remaining', remaining);
      res.setHeader('X-RateLimit-Reset', Math.ceil(record.resetTime / 1000));
      if (record.count > maxRequests) {
        return res.status(429).json({
          success: false,
          error: message
        });
      }
      next();
    } catch (err) {
      next(err);
    }
  };
};
module.exports = rateLimit;
