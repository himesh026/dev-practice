// Type      : Backend Utility
// Date      : 2026-12-13
// ───────────────────────────────────────────────────────
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

/**
 * Validates and parses raw environment variables against predefined rules.
 * Throws detailed descriptive errors if validation fails on startup.
 * @class EnvironmentValidator
 */
class EnvironmentValidator {
  /**
   * Creates an instance of EnvironmentValidator.
   * @param {NodeJS.ProcessEnv} env - The process
