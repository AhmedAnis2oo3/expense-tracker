// src/app/models/expense.model.ts
// TypeScript interfaces for Expense data structures — mirrors the MongoDB schema

/**
 * Expense interface — represents a single expense record
 * Matches the MongoDB Expense schema in the backend
 */
export interface Expense {
  id: string;           // MongoDB ObjectId (returned as string)
  title: string;        // Expense title/name
  amount: number;       // Amount in USD
  category: ExpenseCategory; // Predefined category
  date: string;         // ISO 8601 date string
  description?: string; // Optional notes
  createdAt?: string;   // MongoDB timestamps
  updatedAt?: string;
}

/**
 * CreateExpenseDto — data required to create a new expense
 * Used when sending POST requests to the API
 */
export interface CreateExpenseDto {
  title: string;
  amount: number;
  category: ExpenseCategory;
  date: string;
  description?: string;
}

/**
 * ExpenseStats — dashboard statistics response
 */
export interface ExpenseStats {
  allTimeTotal: number;
  totalCount: number;
  thisMonthTotal: number;
  lastMonthTotal: number;
  categoryBreakdown: CategoryStat[];
  recentExpenses: Expense[];
}

/**
 * CategoryStat — spending breakdown by category
 */
export interface CategoryStat {
  _id: string;           // Category name
  total: number;         // Total amount for this category
  count: number;         // Number of expenses in this category
}

/**
 * ApiResponse — standard API response wrapper
 */
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  count?: number;
  totalAmount?: number;
  errors?: ValidationError[];
}

export interface ValidationError {
  field: string;
  message: string;
}

/**
 * ExpenseFilters — query parameters for filtering expenses
 */
export interface ExpenseFilters {
  startDate?: string;
  endDate?: string;
  category?: string;
  sortBy?: string;
  order?: 'asc' | 'desc';
}

/**
 * Available expense categories (must match backend enum)
 */
export type ExpenseCategory =
  | 'Food & Dining'
  | 'Transportation'
  | 'Shopping'
  | 'Entertainment'
  | 'Healthcare'
  | 'Housing'
  | 'Utilities'
  | 'Education'
  | 'Travel'
  | 'Personal Care'
  | 'Business'
  | 'Other';

/**
 * Array of all valid categories — used in dropdowns
 */
export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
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
];

/**
 * Category metadata — colors and icons for UI
 */
export const CATEGORY_META: Record<ExpenseCategory, { color: string; icon: string }> = {
  'Food & Dining':   { color: '#4f8ef7', icon: '🍽️' },
  'Transportation':  { color: '#2ecf8e', icon: '🚗' },
  'Shopping':        { color: '#a78bfa', icon: '🛍️' },
  'Entertainment':   { color: '#f5a623', icon: '🎬' },
  'Healthcare':      { color: '#f05252', icon: '🏥' },
  'Housing':         { color: '#22d3ee', icon: '🏠' },
  'Utilities':       { color: '#fb923c', icon: '⚡' },
  'Education':       { color: '#34d399', icon: '📚' },
  'Travel':          { color: '#818cf8', icon: '✈️' },
  'Personal Care':   { color: '#f472b6', icon: '💆' },
  'Business':        { color: '#fbbf24', icon: '💼' },
  'Other':           { color: '#9ca3af', icon: '📦' },
};
