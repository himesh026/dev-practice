// Type      : Backend Utility
// Date      : 2026-12-29
// ───────────────────────────────────────────────────────
const redis = require('redis');

const redisClient = redis.createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

redisClient.on('error', (err) => console.error('Redis Client Error', err));

(async () => {
    if (!redisClient.isOpen) {
        await redisClient.connect();
    }
})();

/**
 * Express middleware factory for caching HTTP responses in Redis.
 * @param {number} [ttlSeconds=60] - Time-to-live for the cache in seconds.
 * @returns {import('express').RequestHandler} Express middleware function.
 */
function cacheMiddleware(ttlSeconds = 60) {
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

        res.json = async (body) => {
            try {
                if (res.statusCode >= 200 && res.statusCode < 300) {
                    const payload = JSON.stringify({
                        status: res.statusCode,
                        body: body
                    });
                    await redisClient.setEx(key, ttlSeconds, payload);
                }
            } catch (err) {
                console.error('Cache write error:', err);
            }
