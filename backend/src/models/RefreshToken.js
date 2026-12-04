const db = require('../config/database');
const crypto = require('crypto');

const RefreshToken = {
  async create(userId, expiresInDays = 7) {
    const token = crypto.randomBytes(40).toString('hex');
    const expiresAt = new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000).toISOString();
    db.query(
      `INSERT INTO refresh_tokens (token, user_id, expires_at)
       VALUES (?, ?, ?)`,
      [token, userId, expiresAt]
    );
    return token;
  },

  async findByToken(token) {
    return db.getOne(
      'SELECT * FROM refresh_tokens WHERE token = ? AND revoked = FALSE',
      [token]
    );
  },

  async revoke(token) {
    db.query(
      'UPDATE refresh_tokens SET revoked = TRUE WHERE token = ?',
      [token]
    );
  },

  async revokeAllForUser(userId) {
    db.query(
      'UPDATE refresh_tokens SET revoked = TRUE WHERE user_id = ? AND revoked = FALSE',
      [userId]
    );
  },

  async cleanupExpired() {
    db.query(
      'DELETE FROM refresh_tokens WHERE expires_at < ? OR revoked = TRUE',
      [new Date().toISOString()]
    );
  },
};

module.exports = RefreshToken;