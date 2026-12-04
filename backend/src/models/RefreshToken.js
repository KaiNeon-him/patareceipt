const db = require('../config/database');
const crypto = require('crypto');

const RefreshToken = {
  async create(userId, expiresInDays = 7) {
    const token = crypto.randomBytes(40).toString('hex');
    const expiresAt = new Date(Date.now() + expiresInDays * 24 * 60 * 60 * 1000);
    await db.query(
      `INSERT INTO refresh_tokens (token, user_id, expires_at)
       VALUES ($1, $2, $3)`,
      [token, userId, expiresAt]
    );
    return token;
  },

  async findByToken(token) {
    const result = await db.query(
      'SELECT * FROM refresh_tokens WHERE token = $1 AND revoked = FALSE',
      [token]
    );
    return result.rows[0];
  },

  async revoke(token) {
    await db.query(
      'UPDATE refresh_tokens SET revoked = TRUE WHERE token = $1',
      [token]
    );
  },

  async revokeAllForUser(userId) {
    await db.query(
      'UPDATE refresh_tokens SET revoked = TRUE WHERE user_id = $1 AND revoked = FALSE',
      [userId]
    );
  },

  async cleanupExpired() {
    await db.query(
      'DELETE FROM refresh_tokens WHERE expires_at < NOW() OR revoked = TRUE'
    );
  },
};

module.exports = RefreshToken;