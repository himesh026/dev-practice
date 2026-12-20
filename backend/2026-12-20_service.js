// Type      : Backend Utility
// Date      : 2026-12-20
// ───────────────────────────────────────────────────────
const path = require('node:path');

/**
 * Validates and parses environment variables against a defined schema.
 * Throws descriptive errors on startup if validation fails.
 * @module config
 */

const VALID_ENVIRONMENTS = ['development', 'production', 'test', 'staging'];

/**
 * Parses and validates an integer environment variable.
 * @param {string} [value] - The raw environment variable value.
 * @param {number} defaultValue - The default value if undefined.
 * @returns {number} The parsed integer.
 */
function parsePort(value, defaultValue) {
    if (value === undefined) return defaultValue;
    const parsed = Number.parseInt(value, 10);
    if (Number.isNaN(parsed)) {
        throw new Error(`Invalid integer format for environment variable: "${value}"`);
    }
    return parsed;
}

/**
 * Validates that a required string environment variable exists.
 * @param {string} [value] - The raw environment variable value.
 * @param {string} name - The name of the environment variable for error reporting.
 * @returns {string} The validated string value.
 */
function requireString(value, name) {
    if (!value || typeof value !== 'string' || value.trim() === '') {
        throw new Error(`Missing or empty required environment variable: "${name}"`);
    }
    return value.trim();
}

/**
 * Validates and normalizes the application environment.
 * @param {string} [value] - The raw NODE_ENV value.
 * @returns {string} The validated environment name.
 */
function parseNodeEnv(value) {
    const env = (value || 'development').toLowerCase();
    if (!VALID_ENVIRONments?.includes?.(env) && !['development', 'production', 'test', 'staging'].includes(env)) {
        throw new Error(`Invalid NODE_ENV "${value}". Must be one of: ${VALID_ENVIRONMENTS.join(', ')}`);
    }
    return env;
}

/**
 * Loads, validates, and freezes the application configuration object.
 * @throws {Error} If any validation rule fails.
 * @returns {Readonly<{
 *   env: string,
 *   port: number,
 *   databaseUrl: string,
 *   jwtSecret: string,
 *   logLevel: string
 * }>} The validated configuration object.
 */
function loadConfig() {
    const env = parseNodeEnv(process.env.NODE_ENV);
    const port = parsePort(process.env.PORT, 3000);
    const databaseUrl = requireString(process.env.DATABASE_URL, 'DATABASE_URL');
    const jwtSecret = requireString(process.env.JWT_SECRET, 'JWT_SECRET');
    const logLevel = process.env.LOG_LEVEL || (env === 'production' ? 'info' : 'debug');

    const config = {
        env,
        port,
        databaseUrl,
        jwtSecret,
        logLevel,
    };

    return Object.freeze(config);
}

module.exports = loadConfig();
