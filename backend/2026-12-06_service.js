// Type      : Backend Utility
// Date      : 2026-12-06
// ───────────────────────────────────────────────────────
const httpStatusCodes = {
  BAD_REQUEST: 400
};

/**
 * Validates a single value against a specific rule definition.
 * @param {any} value - The input value to validate.
 * @param {Object} rule - The validation rule defining type and requirement.
 * @returns {string|null} Error message if invalid, or null if valid.
 */
function validateField(value, rule) {
  const isUndefined = value === undefined;
  const isNull = value === null;

  if (rule.required && (isUndefined || isNull || value === '')) {
    return 'Field is required';
  }

  if (isUndefined || isNull) {
    return null;
  }

  const expectedType = rule.type;
  const actualType = Array.isArray(value) ? 'array' : typeof value;

  if (expectedType === 'array') {
    if (!Array.isArray(value)) {
      return `Expected type array, got ${actualType}`;
    }
  } else if (actualType !== expectedType) {
    return `Expected type ${expectedType}, got ${actualType}`;
  }

  return null;
}

/**
 * Creates an Express middleware factory for validating req.body against a schema.
 * @param {Object} schema - The validation schema defining expected fields and rules.
 * @returns {Function} Express middleware function.
 */
function createValidator(schema) {
  if (!schema || typeof schema !== 'object') {
    throw new Error('createValidator requires a valid schema object');
  }

  return function validateBodyMiddleware(req, res, next) {
    try {
      const body = req.body ?? {};
      const errors = {};

      for (const [field, rule] of Object.entries(schema)) {
        const value = body[field];
        const errorMessage = validateField(value, rule);

        if (errorMessage) {
          errors[field] = errorMessage;
        }
      }

      if (Object.keys(errors).length > 0) {
        return res.status(httpStatusCodes.BAD_REQUEST).json({
          status: 'fail',
          error: 'Validation Error',
          details: errors
        });
      }

      return next();
    } catch (error) {
      return next(error);
    }
  };
}

module.exports = {
  createValidator
};
