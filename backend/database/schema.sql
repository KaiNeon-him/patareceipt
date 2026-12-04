-- PataReceipt Database Schema (MVP) - SQLite
-- Run: sqlite3 database/patareceipt.db < schema.sql

CREATE TABLE IF NOT EXISTS users (
  user_id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  business_name TEXT NOT NULL,
  default_currency TEXT DEFAULT 'KES',
  email_verified INTEGER DEFAULT 0,
  verification_token TEXT,
  verification_expires TEXT,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS refresh_tokens (
  token_id INTEGER PRIMARY KEY AUTOINCREMENT,
  token TEXT UNIQUE NOT NULL,
  user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  revoked INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_refresh_tokens_token ON refresh_tokens(token);
CREATE INDEX IF NOT EXISTS idx_refresh_tokens_user_id ON refresh_tokens(user_id);

CREATE TABLE IF NOT EXISTS receipts (
  receipt_id TEXT PRIMARY KEY,
  user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
  client_name TEXT NOT NULL,
  client_phone TEXT NOT NULL,
  total_amount REAL NOT NULL,
  terms_and_notes TEXT DEFAULT '',
  status TEXT DEFAULT 'SENT' CHECK (status IN ('SENT', 'VIEWED')),
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS line_items (
  item_id INTEGER PRIMARY KEY AUTOINCREMENT,
  receipt_id TEXT REFERENCES receipts(receipt_id) ON DELETE CASCADE,
  description TEXT NOT NULL,
  quantity INTEGER NOT NULL CHECK (quantity >= 1),
  price REAL NOT NULL CHECK (price > 0)
);

CREATE INDEX IF NOT EXISTS idx_receipts_user_id ON receipts(user_id);
CREATE INDEX IF NOT EXISTS idx_receipts_status ON receipts(status);
CREATE INDEX IF NOT EXISTS idx_receipts_created_at ON receipts(created_at);
CREATE INDEX IF NOT EXISTS idx_line_items_receipt_id ON line_items(receipt_id);

CREATE TABLE IF NOT EXISTS receipt_templates (
  template_id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  is_default INTEGER DEFAULT 0,
  primary_color TEXT DEFAULT '#1a1a2e',
  font_family TEXT DEFAULT 'Helvetica',
  show_logo INTEGER DEFAULT 1,
  show_watermark INTEGER DEFAULT 1,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS payment_transactions (
  transaction_id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER REFERENCES users(user_id) ON DELETE CASCADE,
  receipt_id TEXT REFERENCES receipts(receipt_id) ON DELETE SET NULL,
  amount REAL NOT NULL,
  currency TEXT DEFAULT 'USD',
  provider TEXT NOT NULL,
  provider_reference TEXT,
  status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'COMPLETED', 'FAILED')),
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_templates_user_id ON receipt_templates(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_user_id ON payment_transactions(user_id);