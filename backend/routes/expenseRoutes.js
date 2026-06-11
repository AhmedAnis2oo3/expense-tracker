// routes/expenseRoutes.js
// Defines all RESTful API routes for expense management

const express = require('express');
const router = express.Router();

// Import controller functions
const {
  getAllExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
  getStats,
} = require('../controllers/expenseController');

// Import validation middleware
const {
  validateExpense,
  validateObjectId,
  validateQueryParams,
} = require('../middleware/validation');

/**
 * Route Definitions:
 *
 * GET    /api/expenses/stats   - Get dashboard statistics (must be before /:id)
 * GET    /api/expenses         - Get all expenses (with optional filters)
 * GET    /api/expenses/:id     - Get single expense by ID
 * POST   /api/expenses         - Create new expense
 * PUT    /api/expenses/:id     - Update existing expense
 * DELETE /api/expenses/:id     - Delete expense
 */

// Statistics route (defined before /:id to prevent conflict)
router.get('/stats', getStats);

// Get all expenses with optional query parameter filtering
router.get('/', validateQueryParams, getAllExpenses);

// Get single expense by ID
router.get('/:id', validateObjectId, getExpenseById);

// Create new expense
router.post('/', validateExpense, createExpense);

// Update existing expense
router.put('/:id', validateObjectId, validateExpense, updateExpense);

// Delete expense
router.delete('/:id', validateObjectId, deleteExpense);

module.exports = router;
