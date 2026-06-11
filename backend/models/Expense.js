// models/Expense.js
// Defines the MongoDB schema and model for Expense entities

const mongoose = require('mongoose');

/**
 * Expense Schema - Defines the structure of expense documents in MongoDB
 * Fields: title, amount, category, date, description, timestamp
 */
const ExpenseSchema = new mongoose.Schema(
  {
    // Title/name of the expense (required)
    title: {
      type: String,
      required: [true, 'Expense title is required'],
      trim: true,                   // Remove leading/trailing whitespace
      minlength: [2, 'Title must be at least 2 characters long'],
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },

    // Amount spent (required, must be positive)
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: [0.01, 'Amount must be greater than 0'],
      max: [999999.99, 'Amount cannot exceed 999,999.99'],
    },

    // Expense category for grouping and analytics
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: [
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
        ],
        message: '{VALUE} is not a valid category',
      },
    },

    // Date when the expense occurred
    date: {
      type: Date,
      required: [true, 'Date is required'],
      default: Date.now,
    },

    // Optional description for additional context
    description: {
      type: String,
      trim: true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
      default: '',
    },
  },
  {
    // Mongoose automatically adds createdAt and updatedAt fields
    timestamps: true,

    // Transform the output to include id instead of _id
    toJSON: {
      transform: function (doc, ret) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Index for faster queries by date and category
ExpenseSchema.index({ date: -1 });
ExpenseSchema.index({ category: 1 });

// Virtual field to format amount as currency string
ExpenseSchema.virtual('formattedAmount').get(function () {
  return `$${this.amount.toFixed(2)}`;
});

/**
 * Static method to get expense summary statistics
 * Returns total amount, count, and category breakdown
 */
ExpenseSchema.statics.getSummary = async function (filter = {}) {
  const result = await this.aggregate([
    { $match: filter },
    {
      $group: {
        _id: '$category',
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    { $sort: { total: -1 } },
  ]);
  return result;
};

// Create and export the Expense model
const Expense = mongoose.model('Expense', ExpenseSchema);

module.exports = Expense;
