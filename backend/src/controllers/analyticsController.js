const db = require('../config/database');

const Analytics = {
  async getStats(userId) {
    const totalResult = db.getOne(
      'SELECT COUNT(*) as total, COALESCE(SUM(total_amount), 0) as total_amount FROM receipts WHERE user_id = ?',
      [userId]
    );
    const viewedResult = db.getOne(
      "SELECT COUNT(*) as viewed FROM receipts WHERE user_id = ? AND status = 'VIEWED'",
      [userId]
    );
    const sentResult = db.getOne(
      "SELECT COUNT(*) as sent FROM receipts WHERE user_id = ? AND status = 'SENT'",
      [userId]
    );
    const recentResult = db.getAll(
      'SELECT * FROM receipts WHERE user_id = ? ORDER BY created_at DESC LIMIT 5',
      [userId]
    );
    return {
      totalReceipts: parseInt(totalResult.total, 10),
      totalAmount: parseFloat(totalResult.total_amount),
      viewedReceipts: parseInt(viewedResult.viewed, 10),
      sentReceipts: parseInt(sentResult.sent, 10),
      recentReceipts: recentResult,
    };
  },
};

module.exports = Analytics;