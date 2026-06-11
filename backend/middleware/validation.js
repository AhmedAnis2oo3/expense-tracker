// middleware/validation.js
// Input validation middleware using express-validator

const { body, param, query, validationResult } = require('express-validator');

/**
 * Helper function to check validation results
 * Returns 400 with error details if validation fails
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }
  next();
};

/**
 * Validation rules for creating/updating an expense
 */
const validateExpense = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Title is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Title must be between 2 and 100 characters'),

  body('amount')
    .notEmpty()
    .withMessage('Amount is required')
    .isFloat({ min: 0.01, max: 999999.99 })
    .withMessage('Amount must be a positive number between 0.01 and 999,999.99'),

  body('category')
    .notEmpty()
    .withMessage('Category is required')
    .isIn([
      'Food & Dining',
      'Transportation',
      'Shopping',
      'Entertainment',
      'Healthcare',
      'Housing',
      'Utilities',
      'Education',
      'Travel',
      'Personal Care',
      'Business',
      'Other',
    ])
    .withMessage('Invalid category selected'),

  body('date')
    .optional()
    .isISO8601()
    .withMessage('Date must be a valid ISO 8601 date'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters'),

  handleValidationErrors,
];

/**
 * Validation for MongoDB ObjectId parameters
 */
const validateObjectId = [
  param('id').isMongoId().withMessage('Invalid expense ID format'),
  handleValidationErrors,
];

/**
 * Validation for query parameters (filtering)
 */
const validateQueryParams = [
  query('startDate')
    .optional()
    .isISO8601()
    .withMessage('startDate must be a valid ISO 8601 date'),

  query('endDate')
    .optional()
    .isISO8601()
    .withMessage('endDate must be a valid ISO 8601 date'),

  query('category')
    .optional()
    .isIn([
      'Food & Dining',
      'Transportation',
      'Shopping',
      'Entertainment',
      'Healthcare',
      'Housing',
      'Utilities',
      'Education',
      'Travel',
      'Personal Care',
      'Business',
      'Other',
      '',
    ])
    .withMessage('Invalid category filter'),

  handleValidationErrors,
];

module.exports = {
  validateExpense,
  validateObjectId,
  validateQueryParams,
};
