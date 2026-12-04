require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || (process.env.NODE_ENV === 'production' ? '' : '*'),
  rateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 100,
  },
  authRateLimit: {
    windowMs: 15 * 60 * 1000,
    max: 10,
  },
  pdf: {
    watermark: 'Secured by PataReceipt',
    defaultCurrency: 'KES',
    currencySymbol: 'KSh',
  },
  maxRequestSize: '1mb',
};