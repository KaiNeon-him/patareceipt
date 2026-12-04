const db = require('../config/database');
const bcrypt = require('bcryptjs');

const crypto = require('crypto');

const User = {
  async create({ email, password, businessName, defaultCurrency = 'KES' }) {
    const passwordHash = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const result = await db.query(
      `INSERT INTO users (email, password_hash, business_name, default_currency, verification_token, verification_expires)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING user_id, email, business_name, default_currency, email_verified, verification_token, verification_expires, created_at`,
      [email, passwordHash, businessName, defaultCurrency, verificationToken, verificationExpires]
    );
    return result.rows[0];
  },

  async findByEmail(email) {
    const result = await db.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );
    return result.rows[0];
  },

  async findById(userId) {
    const result = await db.query(
      'SELECT user_id, email, business_name, default_currency, email_verified, created_at FROM users WHERE user_id = $1',
      [userId]
    );
    return result.rows[0];
  },

  async comparePassword(plainPassword, hash) {
    return bcrypt.compare(plainPassword, hash);
  },

  async verifyEmail(token) {
    const result = await db.query(
      `UPDATE users
       SET email_verified = TRUE, verification_token = NULL, verification_expires = NULL
       WHERE verification_token = $1 AND verification_expires > NOW()
       RETURNING user_id, email, email_verified`,
      [token]
    );
    return result.rows[0];
  },

  async updateCurrency(userId, currency) {
    const result = await db.query(
      'UPDATE users SET default_currency = $1 WHERE user_id = $2 RETURNING user_id, default_currency',
      [currency, userId]
    );
    return result.rows[0];
  },
};

module.exports = User;