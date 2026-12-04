require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const appConfig = require('./config/app');

const authRoutes = require('./routes/authRoutes');
const receiptRoutes = require('./routes/receiptRoutes');
const verificationRoutes = require('./routes/verificationRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const mpesaRoutes = require('./routes/mpesaRoutes');

const app = express();

// Security headers
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: 'same-origin' }));
app.use(helmet.referrerPolicy({ policy: 'strict-origin-when-cross-origin' }));

// CORS - restrictive in production
app.use(cors({
  origin: appConfig.corsOrigin,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

// Body parsing with size limits
app.use(express.json({ limit: appConfig.maxRequestSize }));
app.use(express.urlencoded({ extended: true, limit: appConfig.maxRequestSize }));

// General rate limiting
app.use(rateLimit(appConfig.rateLimit));

// Stricter rate limiting for auth endpoints
const authLimiter = rateLimit(appConfig.authRateLimit);

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'patareceipt-backend' }));

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/receipts', receiptRoutes);
app.use('/api', verificationRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/mpesa', mpesaRoutes);

// Sanitize error responses - never leak stack traces
app.use((err, req, res, next) => {
  if (process.env.NODE_ENV === 'production') {
    res.status(500).json({ error: 'Internal server error' });
  } else {
    console.error(err.stack);
    res.status(500).json({ error: err.message, stack: err.stack });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

const PORT = appConfig.port;
app.listen(PORT, () => {
  console.log(`PataReceipt backend running on port ${PORT}`);
});

module.exports = app;