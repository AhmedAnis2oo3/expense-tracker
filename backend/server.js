// server.js
// Main entry point for the Express.js backend server

require('dotenv').config(); // Load environment variables from .env file

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const connectDB = require('./config/database');
const expenseRoutes = require('./routes/expenseRoutes');

// Initialize Express application
const app = express();
const PORT = process.env.PORT || 3000;

// ============================================================
// MIDDLEWARE CONFIGURATION
// ============================================================

// Enable CORS for Angular frontend (running on port 4200)
app.use(
  cors({
    origin: ['http://localhost:4200', 'http://localhost:4201'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);

// Parse JSON request bodies
app.use(express.json({ limit: '10kb' })); // Limit request body size

// Parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// HTTP request logger (only in development)
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// ============================================================
// API ROUTES
// ============================================================

// Mount expense routes under /api/expenses
app.use('/api/expenses', expenseRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Expense Tracker API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Welcome to Expense Tracker API',
    endpoints: {
      health: 'GET /api/health',
      expenses: 'GET /api/expenses',
      stats: 'GET /api/expenses/stats',
    },
  });
});

// ============================================================
// ERROR HANDLING MIDDLEWARE
// ============================================================

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
});

// ============================================================
// SERVER STARTUP
// ============================================================

// Connect to MongoDB, then start the server
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log('');
    console.log('🚀 ========================================');
    console.log(`🚀  Expense Tracker API Server Started`);
    console.log('🚀 ========================================');
    console.log(`📡 Server:      http://localhost:${PORT}`);
    console.log(`📊 API:         http://localhost:${PORT}/api/expenses`);
    console.log(`💚 Health:      http://localhost:${PORT}/api/health`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV}`);
    console.log('🚀 ========================================');
    console.log('');
  });
};

startServer();

module.exports = app;
