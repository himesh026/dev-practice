// Type      : Backend Utility
// Date      : 2026-12-15
// ───────────────────────────────────────────────────────
const createValidationError = (errors) => {
  const error = new Error('Validation Failed');
  error.statusCode = 400;
  error.errors = errors;
  return error;
};

const validateField = (value, rules, fieldPath) => {
  if (rules.required && (value === undefined || value === null || value === '')) {
    return `Field '${fieldPath}' is required`;
  }
  if (value === undefined || value === null) {
    return null;
  }
  if (
