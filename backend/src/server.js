const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const dotenv = require('dotenv');
const { pool } = require('./config/db');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Database Connection Check
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Error connecting to the database:', err);
  } else {
    console.log('Database connected successfully:', res.rows[0].now);
  }
});

// Basic Route
app.get('/', (req, res) => {
  res.json({ message: 'BeautyPro Manager API is running' });
});

// Import Routes
app.use('/api/auth', require('./routes/authRoutes'));
// app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/pricing', require('./routes/pricingRoutes'));
// app.use('/api/pricing', require('./routes/pricingRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));
// app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/transactions', require('./routes/transactionRoutes'));

// Start Server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
