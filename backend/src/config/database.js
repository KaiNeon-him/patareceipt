const path = require('path');
const fs = require('fs');
require('dotenv').config();

const dbPath = process.env.DB_PATH || path.join(__dirname, '../../database/patareceipt.json');

// In-memory store backed by a JSON file (no native compilation needed)
let store = {};

// Load existing data or initialize empty
const load = () => {
  try {
    if (fs.existsSync(dbPath)) {
      store = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    } else {
      store = {};
    }
  } catch (err) {
    store = {};
  }
};

const save = () => {
  const dir = path.dirname(dbPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(dbPath, JSON.stringify(store, null, 2));
};

load();

// Auto-initialize schema on startup
const schemaPath = path.join(__dirname, '../../database/schema.sql');
if (fs.existsSync(schemaPath)) {
  const schema = fs.readFileSync(schemaPath, 'utf8');
  // Parse CREATE TABLE statements from SQL schema
  const tableMatches = schema.match(/CREATE TABLE IF NOT EXISTS (\w+) \(([\s\S]*?)\);/g);
  if (tableMatches) {
    for (const match of tableMatches) {
      const tableNameMatch = match.match(/CREATE TABLE IF NOT EXISTS (\w+) /);
      if (tableNameMatch) {
        const tableName = tableNameMatch[1];
        if (!store[tableName]) {
          store[tableName] = [];
        }
      }
    }
    save();
  }
}

module.exports = {
  query: (text, params = []) => {
    // Simple INSERT/UPDATE/DELETE handler
    const sql = text.trim();
    if (sql.startsWith('INSERT')) {
      const tableMatch = sql.match(/INTO (\w+) /);
      if (tableMatch) {
        const table = tableMatch[1];
        if (!store[table]) store[table] = [];
        // Extract values from VALUES clause
        const valuesMatch = sql.match(/VALUES\s*\(([\s\S]*?)\)/i);
        if (valuesMatch) {
          const valuesStr = valuesMatch[1];
          // Parse parameter placeholders
          const paramCount = (valuesStr.match(/\?/g) || []).length;
          const colsMatch = sql.match(/\(([\s\S]*?)\)\s*VALUES/);
          const cols = colsMatch ? colsMatch[1].split(',').map(c => c.trim()) : [];
          const row = {};
          for (let i = 0; i < cols.length; i++) {
            row[cols[i]] = params[i] !== undefined ? params[i] : null;
          }
          // Add auto-increment ID if not present
          if (!row[cols[0]] && cols[0].endsWith('_id')) {
            row[cols[0]] = store[table].length + 1;
          }
          store[table].push(row);
          save();
          return { changes: 1, lastInsertRowid: row[cols[0]] || store[table].length };
        }
      }
    } else if (sql.startsWith('UPDATE')) {
      const tableMatch = sql.match(/UPDATE (\w+) SET/);
      if (tableMatch) {
        const table = tableMatch[1];
        let changes = 0;
        // Simple WHERE clause parsing
        const whereMatch = sql.match(/WHERE\s+(.+)$/i);
        if (whereMatch && store[table]) {
          const whereClause = whereMatch[1];
          for (const row of store[table]) {
            if (evalWhere(row, whereClause, params)) {
              // Apply SET changes
              const setMatch = sql.match(/SET\s+(.+?)\s+WHERE/i);
              if (setMatch) {
                const assignments = setMatch[1].split(',');
                for (const assignment of assignments) {
                  const [col, val] = assignment.split('=').map(s => s.trim());
                  row[col] = parseValue(val, params);
                }
              }
              changes++;
            }
          }
          save();
          return { changes };
        }
      }
    } else if (sql.startsWith('DELETE')) {
      const tableMatch = sql.match(/FROM (\w+) /);
      if (tableMatch) {
        const table = tableMatch[1];
        if (store[table]) {
          const whereMatch = sql.match(/WHERE\s+(.+)$/i);
          if (whereMatch) {
            const whereClause = whereMatch[1];
            const originalLength = store[table].length;
            store[table] = store[table].filter(row => !evalWhere(row, whereClause, params));
            save();
            return { changes: originalLength - store[table].length };
          }
        }
      }
    }
    return { changes: 0 };
  },
  getAll: (text, params = []) => {
    const sql = text.trim();
    if (sql.startsWith('SELECT')) {
      const tableMatch = sql.match(/FROM (\w+) /);
      if (tableMatch) {
        const table = tableMatch[1];
        if (!store[table]) return [];
        let results = [...store[table]];
        // WHERE clause
        const whereMatch = sql.match(/WHERE\s+(.+?)(?:ORDER|LIMIT|$)/i);
        if (whereMatch) {
          const whereClause = whereMatch[1].trim();
          results = results.filter(row => evalWhere(row, whereClause, params));
        }
        // ORDER BY
        const orderMatch = sql.match(/ORDER BY\s+(\w+)\s+(DESC|ASC)?/i);
        if (orderMatch) {
          const [, col, dir] = orderMatch;
          results.sort((a, b) => {
            const av = a[col], bv = b[col];
            if (av < bv) return dir === 'DESC' ? 1 : -1;
            if (av > bv) return dir === 'DESC' ? -1 : 1;
            return 0;
          });
        }
        // LIMIT
        const limitMatch = sql.match(/LIMIT\s+(\d+)(?:\s+OFFSET\s+(\d+))?/i);
        if (limitMatch) {
          const limit = parseInt(limitMatch[1], 10);
          const offset = limitMatch[2] ? parseInt(limitMatch[2], 10) : 0;
          results = results.slice(offset, offset + limit);
        }
        return results;
      }
    }
    return [];
  },
  getOne: (text, params = []) => {
    const results = module.exports.getAll(text, params);
    return results[0] || undefined;
  },
  exec: (text) => {
    // For schema.sql - we already handled CREATE TABLE on load
    return {};
  },
  db: { close: () => {} },
};

// Helper: evaluate a simple WHERE clause against a row
function evalWhere(row, clause, params) {
  // Handle simple column = value comparisons
  // Replace ? with parameter values
  let paramIndex = 0;
  const processed = clause.replace(/\?/g, () => {
    const val = params[paramIndex++];
    return typeof val === 'string' ? `'${val}'` : val;
  });

  // Handle column = value
  const eqMatch = processed.match(/(\w+)\s*=\s*['"]?([^'"]+)['"]?/);
  if (eqMatch) {
    const [, col, val] = eqMatch;
    const rowVal = row[col];
    const compareVal = val === 'TRUE' ? true : val === 'FALSE' ? false : val;
    return rowVal == compareVal;
  }

  // Handle column IS NULL
  if (processed.match(/\w+\s+IS\s+NULL/i)) {
    const colMatch = processed.match(/(\w+)\s+IS\s+NULL/i);
    return row[colMatch[1]] == null;
  }

  // Handle column > value
  const gtMatch = processed.match(/(\w+)\s*>\s*(\d+)/);
  if (gtMatch) {
    const [, col, val] = gtMatch;
    return (row[col] || 0) > parseInt(val, 10);
  }

  return true;
}

// Helper: parse a value from SET clause
function parseValue(val, params) {
  if (val.startsWith('?')) {
    const idx = parseInt(val.substring(1), 10);
    return params[idx];
  }
  if (val.startsWith("'") && val.endsWith("'")) {
    return val.slice(1, -1);
  }
  return val;
}