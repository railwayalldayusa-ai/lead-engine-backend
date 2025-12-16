const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(path.join(__dirname, "leads.db"));

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY,
      source TEXT,
      city TEXT,
      description TEXT,
      urgency INTEGER DEFAULT 0,
      url TEXT,
      price_cents INTEGER DEFAULT 9900,
      purchased INTEGER DEFAULT 0,
      purchased_by TEXT,
      purchased_at TEXT
    )
  `);
});

module.exports = db;
