const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const dbPath = process.env.DB_PATH || path.join(__dirname, '../../database/patareceipt.db');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Auto-initialize schema on startup
const schemaPath = path.join(__dirname, '../../database/schema.sql');
if (fs.existsSync(schemaPath)) {
  const schema = fs.readFileSync(schemaPath, 'utf8');
  db.exec(schema);
}

module.exports = {
  query: (text, params = []) => {
    // Convert $1, $2 placeholders to ? for SQLite
    const sql = text.replace(/\$(\d+)/g, '?');
    const stmt = db.prepare(sql);
    return stmt.run(params);
  },
  getAll: (text, params = []) => {
    const sql = text.replace(/\$(\d+)/g, '?');
    const stmt = db.prepare(sql);
    return stmt.all(params);
  },
  getOne: (text, params = []) => {
    const sql = text.replace(/\$(\d+)/g, '?');
    const stmt = db.prepare(sql);
    return stmt.get(params);
  },
  exec: (text) => db.exec(text),
  db,
};