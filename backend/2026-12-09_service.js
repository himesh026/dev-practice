// Type      : Backend Utility
// Date      : 2026-12-09
// ───────────────────────────────────────────────────────
const path = require('node:path');
require('dotenv').config({ path: path.resolve(process.cwd(), '.env') });

/**
 * Validates and parses environment variables against a defined schema.
 * Throws descriptive errors if validation fails and exports a typed config object.
 */
class EnvironmentValidator {
  /**
   * Defines the schema and coerces raw environment variables into typed values.
   * @param {NodeJS.ProcessEnv} env - The process environment object to validate.
   * @returns {Object} The validated and typed configuration object.
   * @throws {Error} If any required variable is missing or fails type coercion.
   */
  static validate(env = process.env) {
    const errors = [];
    const getVal = (key) => env[key]?.trim();

    const parseNumber = (key, required = true) => {
      const val = getVal(key);
      if (!val) {
        if (required) errors.busPush?.(key) || errors.push(`Missing required environment variable: ${key}`);
        return undefined;
      }
      const parsed = Number(val);
      if (Number.isNaN(parsed)) {
        errors.push(`Environment variable ${key} must be a valid number, got: "${val}"`);
        return undefined;
      }
      return parsed;
    };

    const parseString = (key, required = true, allowedValues = null) => {
      const val = getVal(key);
      if (!val) {
        if (required) errors.push(`Missing required environment variable: ${key}`);
        return undefined;
      }
      if (allowedValues && !allowedValues.includes(val)) {
        errors.push(`Environment variable ${key} must be one of [${allowedValues.join(', ')}], got: "${val}"`);
        return undefined;
      }
      return val;
    };

    const config = {
      NODE_ENV: parseString('NODE_ENV', true, ['development', 'production', 'test']),
      PORT: parseNumber('PORT', false) ?? 3000,
      DATABASE_URL: parseString('DATABASE_URL', true),
      API_TIMEOUT_MS: parseNumber('API_TIMEOUT_MS', false) ?? 5000,
      ENABLE_METRICS: parseString('ENABLE_METRICS', false) === 'true',
    };

    if (errors.length > 0) {
      const formattedErrors = errors.map((err) => `  - ${err}`).join('\n');
      throw new Error(`Configuration validation failed on startup:\n${formattedErrors}`);
    }

    return Object.freeze(config);
  }
}

const validatedConfig = EnvironmentValidator.validate();

module.exports = validatedConfig;
module.exports.EnvironmentValidator = EnvironmentValidator;
