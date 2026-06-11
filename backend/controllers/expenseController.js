// controllers/expenseController.js
// Handles all business logic for expense CRUD operations

const Expense = require('../models/Expense');

/**
 * @desc    Get all expenses with optional filtering
 * @route   GET /api/expenses
 * @access  Public
 * @query   startDate, endDate, category
 */
const getAllExpenses = async (req, res) => {
  try {
    const { startDate, endDate, category, sortBy = 'date', order = 'desc' } = req.query;

    // Build dynamic filter object based on query parameters
    const filter = {};

    // Date range filter
    if (startDate || endDate) {
      filter.date = {};
      if (startDate) filter.date.$gte = new Date(startDate);
      if (endDate) filter.date.$lte = new Date(endDate);
    }

    // Category filter
    if (category && category !== '') {
      filter.category = category;
    }

    // Build sort object
    const sortOrder = order === 'asc' ? 1 : -1;
    const sortObj = { [sortBy]: sortOrder };

    // Fetch expenses from database
    const expenses = await Expense.find(filter).sort(sortObj);

    // Calculate summary statistics
    const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    // Group by category for breakdown
    const categoryBreakdown = {};
    expenses.forEach((exp) => {
      if (!categoryBreakdown[exp.category]) {
        categoryBreakdown[exp.category] = { total: 0, count: 0 };
      }
      categoryBreakdown[exp.category].total += exp.amount;
      categoryBreakdown[exp.category].count += 1;
    });

    res.status(200).json({
      success: true,
      count: expenses.length,
      totalAmount: parseFloat(totalAmount.toFixed(2)),
      categoryBreakdown,
      data: expenses,
    });
  } catch (error) {
    console.error('Error fetching expenses:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve expenses',
      error: error.message,
    });
  }
};

/**
 * @desc    Get a single expense by ID
 * @route   GET /api/expenses/:id
 * @access  Public
 */
const getExpenseById = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);

    // Return 404 if expense not found
    if (!expense) {
      return res.status(404).json({
        success: false,
        message: `Expense with ID ${req.params.id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      data: expense,
    });
  } catch (error) {
    console.error('Error fetching expense:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve expense',
      error: error.message,
    });
  }
};

/**
 * @desc    Create a new expense
 * @route   POST /api/expenses
 * @access  Public
 */
const createExpense = async (req, res) => {
  try {
    const { title, amount, category, date, description } = req.body;

    // Create new expense document
    const expense = new Expense({
      title,
      amount: parseFloat(amount),
      category,
      date: date ? new Date(date) : new Date(),
      description: description || '',
    });

    // Save to MongoDB
    const savedExpense = await expense.save();

    res.status(201).json({
      success: true,
      message: 'Expense created successfully',
      data: savedExpense,
    });
  } catch (error) {
    console.error('Error creating expense:', error);

    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: messages,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to create expense',
      error: error.message,
    });
  }
};

/**
 * @desc    Update an existing expense
 * @route   PUT /api/expenses/:id
 * @access  Public
 */
const updateExpense = async (req, res) => {
  try {
    const { title, amount, category, date, description } = req.body;

    // Build update object with only provided fields
    const updateData = {};
    if (title !== undefined) updateData.title = title;
    if (amount !== undefined) updateData.amount = parseFloat(amount);
    if (category !== undefined) updateData.category = category;
    if (date !== undefined) updateData.date = new Date(date);
    if (description !== undefined) updateData.description = description;

    // Find and update, return new document, run validators
    const expense = await Expense.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,           // Return updated document
        runValidators: true, // Run schema validators on update
      }
    );

    // Return 404 if expense not found
    if (!expense) {
      return res.status(404).json({
        success: false,
        message: `Expense with ID ${req.params.id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Expense updated successfully',
      data: expense,
    });
  } catch (error) {
    console.error('Error updating expense:', error);

    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: messages,
      });
    }

    res.status(500).json({
      success: false,
      message: 'Failed to update expense',
      error: error.message,
    });
  }
};

/**
 * @desc    Delete an expense by ID
 * @route   DELETE /api/expenses/:id
 * @access  Public
 */
const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);

    // Return 404 if expense not found
    if (!expense) {
      return res.status(404).json({
        success: false,
        message: `Expense with ID ${req.params.id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      message: 'Expense deleted successfully',
      data: { id: req.params.id },
    });
  } catch (error) {
    console.error('Error deleting expense:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete expense',
      error: error.message,
    });
  }
};

/**
 * @desc    Get dashboard statistics
 * @route   GET /api/expenses/stats
 * @access  Public
 */
const getStats = async (req, res) => {
  try {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);

    // Get all expenses for this month
    const thisMonthExpenses = await Expense.find({ date: { $gte: startOfMonth } });

    // Get all expenses for last month
    const lastMonthExpenses = await Expense.find({
      date: { $gte: startOfLastMonth, $lte: endOfLastMonth },
    });

    // Get recent 5 expenses
    const recentExpenses = await Expense.find().sort({ date: -1 }).limit(5);

    // Get category breakdown for all time
    const categoryStats = await Expense.getSummary();

    // Calculate totals
    const thisMonthTotal = thisMonthExpenses.reduce((sum, e) => sum + e.amount, 0);
    const lastMonthTotal = lastMonthExpenses.reduce((sum, e) => sum + e.amount, 0);
    const allTimeTotal = await Expense.aggregate([
      { $group: { _id: null, total: { $sum: '$amount' }, count: { $sum: 1 } } },
    ]);

    res.status(200).json({
      success: true,
      data: {
        thisMonthTotal: parseFloat(thisMonthTotal.toFixed(2)),
        lastMonthTotal: parseFloat(lastMonthTotal.toFixed(2)),
        allTimeTotal: allTimeTotal[0]?.total || 0,
        totalCount: allTimeTotal[0]?.count || 0,
        categoryBreakdown: categoryStats,
        recentExpenses,
      },
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve statistics',
      error: error.message,
    });
  }
};

module.exports = {
  getAllExpenses,
  getExpenseById,
  createExpense,
  updateExpense,
  deleteExpense,
  getStats,
};
