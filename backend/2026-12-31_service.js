// Type      : Backend Utility
// Date      : 2026-12-31
// ───────────────────────────────────────────────────────
const assert = require('node:assert');

/**
 * Validates and parses environment variables against a defined schema.
 * Throws descriptive errors if validation fails and exits process gracefully in production.
 * 
 * @param {Object} [customEnv=process.env] - Environment object to validate (useful for testing).
 * @returns {Object} The strongly-typed and validated configuration object.
 * @throws {TypeError} If environment variables do not match the expected types.
 */
function validateConfig(customEnv = process.env) {
  const errors = [];

  const getEnv = (key, type, required = true, defaultValue = undefined) => {
    const val = customEnv[key];
    if (val === undefined || val === '') {
      if (required) {
        errors.push(`Missing required environment variable: ${key}`);
      }
      return defaultValue;
    }
    if (type === 'number') {
      const parsed = Number(val);
      if (Number.isNaN(parsed)) {
        errors.push(`Environment variable ${key} must be a valid number, got "${val}"`);
        return defaultValue;
      }
      return parsed;
    }
    if (type === 'boolean') {
      if (val.toLowerCase() === 'true') return true;
      if (val.toLowerCase() === 'false') return false;
      errors.push(`Environment variable ${key} must be a boolean ('true' or 'false'), got "${val}"`);
      return defaultValue;
    }
    return val;
  };

  const config = {
    env: getEnv('NODE_ENV', 'string', false, 'development'),
    port: getEnv('PORT', 'number', false, 3000),
    databaseUrl: getEnv('DATABASE_URL', 'string', true),
    apiKey: getEnv('API_KEY', 'string', true),
    jwtSecret: getEnv('JWT_SECRET', 'string', true),
    requestTimeoutMs: getEnv('REQUEST_TIMEOUT_MS', 'number', false, 5000),
    enableFeatureX: getEnv('ENABLE_FEATURE_X', 'boolean', false, false),
  };

  if (errors.length > 0) {
    const errorMessage = `Environment validation failed:\n- ${errors.join('\n- ')}`;
    const error = new TypeError(errorMessage);
    error.code = 'ERR_INVALID_ENV';
    throw error;
  }

  return Object.freeze(config);
}

let cachedConfig;
try {
  cachedConfig = validateConfig();
} catch (err) {
  console.error(`[FATAL] ${err.message}`);
  process.exit(1);
}

/**
 * Validated and frozen application configuration object.
 * Guaranteed to contain all required environment variables with correct types.
 * @type {Object}
 */
module.exports = cachedConfig;
module.exports.validateConfig = validateConfig;
