const db = require('../config/database');
const { v4: uuidv4 } = require('uuid');

const Receipt = {
  async create({ userId, clientName, clientPhone, items, termsAndNotes }) {
    const receiptId = 'PR-' + uuidv4().substring(0, 8).toUpperCase();
    const totalAmount = items.reduce((sum, item) => sum + item.quantity * item.price, 0);

    db.exec('BEGIN TRANSACTION');
    try {
      const receiptResult = db.query(
        `INSERT INTO receipts (receipt_id, user_id, client_name, client_phone, total_amount, terms_and_notes, status)
         VALUES (?, ?, ?, ?, ?, ?, 'SENT')
         RETURNING *`,
        [receiptId, userId, clientName, clientPhone, totalAmount, termsAndNotes || '']
      );

      const insertItem = db.prepare(
        `INSERT INTO line_items (receipt_id, description, quantity, price)
         VALUES (?, ?, ?, ?)`
      );
      for (const item of items) {
        insertItem.run(receiptId, item.description, item.quantity, item.price);
      }

      db.exec('COMMIT');
      return { ...receiptResult.rows[0], items };
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }
  },

  async listByUser(userId, { status, limit = 50, offset = 0 } = {}) {
    let sql = 'SELECT * FROM receipts WHERE user_id = ?';
    const params = [userId];
    if (status) {
      sql += ' AND status = ?';
      params.push(status);
    }
    sql += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);
    return db.getAll(sql, params);
  },

  async findById(receiptId, userId) {
    return db.getOne(
      'SELECT * FROM receipts WHERE receipt_id = ? AND user_id = ?',
      [receiptId, userId]
    );
  },

  async getItems(receiptId) {
    return db.getAll(
      'SELECT * FROM line_items WHERE receipt_id = ? ORDER BY item_id',
      [receiptId]
    );
  },

  async markViewed(receiptId) {
    return db.getOne(
      'UPDATE receipts SET status = ? WHERE receipt_id = ? RETURNING *',
      ['VIEWED', receiptId]
    );
  },
};

module.exports = Receipt;