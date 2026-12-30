// Type      : Backend Utility
// Date      : 2026-12-30
// ───────────────────────────────────────────────────────
const { createClient } = require('redis');

const redisClient = createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
});

redisClient.on('error', (err) => console.error('Redis Client Error', err));

(async () => {
  if (!redisClient.isOpen) {
    await redisClient.connect();
  }
})();

/**
 * Creates an Express middleware for caching HTTP responses in Redis.
 * 
 * @param {number} ttlSeconds - Time-to-live for the cache in seconds.
 * @returns {import('express').RequestHandler} Express middleware function.
 */
function cacheMiddleware(ttlSeconds) {
  return async (req, res, next) => {
    if (req.method !== 'GET') {
      return next();
    }

    const key = `cache:${req.originalUrl || req.url}`;

    try {
      const cachedResponse = await redisClient.get(key);
      if (cachedResponse) {
        const parsed = JSON.parse(cachedResponse);
        res.setHeader('X-Cache', 'HIT');
        return res.status(parsed.status).json(parsed.body);
      }
    } catch (err) {
      console.error('Cache read error:', err);
    }

    res.setHeader('X-Cache', 'MISS');
    const originalJson = res.json.bind(res);

    res.jsonapticBody = null;
    res.json = function (body) {
      res.jsonapticBody = body;
      const responseData = {
        status: res.statusCode,
        body: body
      };

      redisClient.setEx(key, ttlSeconds, JSON.stringify(responseData))
        .catch((err) => console.error('Cache write error:', err));

      return originalJson(body);
    };

    next();
  };
}

/**
 * Invalidates cache entries matching a specific URL pattern or exact key.
 * 
 * @param {string} urlPattern - The URL or pattern to invalidate.
 * @returns {Promise<void>}
 */
async function invalidateCache(urlPattern) {
  try {
    const key = `cache:${urlPattern}`;
    const exists = await redisClient.exists(key);
    if (exists) {
      await redisClient.del(key);
    } else {
      const keys = await redisClient.keys(`cache:*${urlPattern}*`);
      if (keys.length > 0) {
        await redisClient.del(keys);
      }
    }
  } catch (err) {
    console.error('Cache invalidation error:', err);
    throw err;
  }
}

module.exports = {
  cacheMiddleware,
  invalidateCache,
  redisClient
};
