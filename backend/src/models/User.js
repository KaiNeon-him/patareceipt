const db = require('../config/database');
const bcrypt = require('bcryptjs');

const crypto = require('crypto');

const User = {
  async create({ email, password, businessName, defaultCurrency = 'KES' }) {
    const passwordHash = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    const result = db.query(
      `INSERT INTO users (email, password_hash, business_name, default_currency, verification_token, verification_expires)
       VALUES (?, ?, ?, ?, ?, ?)
       RETURNING user_id, email, business_name, default_currency, email_verified, verification_token, verification_expires, created_at`,
      [email, passwordHash, businessName, defaultCurrency, verificationToken, verificationExpires]
    );
    return result.rows[0];
  },

  async findByEmail(email) {
    return db.getOne('SELECT * FROM users WHERE email = ?', [email]);
  },

  async findById(userId) {
    return db.getOne(
      'SELECT user_id, email, business_name, default_currency, email_verified, created_at FROM users WHERE user_id = ?',
      [userId]
    );
  },

  async comparePassword(plainPassword, hash) {
    return bcrypt.compare(plainPassword, hash);
  },

  async verifyEmail(token) {
    return db.getOne(
      `UPDATE users
       SET email_verified = TRUE, verification_token = NULL, verification_expires = NULL
       WHERE verification_token = ? AND verification_expires > ?
       RETURNING user_id, email, email_verified`,
      [token, new Date().toISOString()]
    );
  },

  async updateCurrency(userId, currency) {
    return db.getOne(
      'UPDATE users SET default_currency = ? WHERE user_id = ? RETURNING user_id, default_currency',
      [currency, userId]
    );
  },
};

module.exports = User;