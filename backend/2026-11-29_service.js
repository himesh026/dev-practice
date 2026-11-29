// Type      : Backend Utility
// Date      : 2026-11-29
// ───────────────────────────────────────────────────────
const util = require('util');

/**
 * Custom application error class.
 * Extends `Error` to provide structured error information,
 * including an HTTP status code and an `isOperational` flag
 * to distinguish between trusted operational errors and programming errors.
 */
class
