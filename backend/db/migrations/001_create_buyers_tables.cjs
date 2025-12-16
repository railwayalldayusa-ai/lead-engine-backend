const db = require("../database.cjs");

async function migrate() {
  console.log("?? Creating buyers tables...");

  await db.run(`
    CREATE TABLE IF NOT EXISTS buyers_raw (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      address TEXT,
      place_id TEXT UNIQUE,
      city TEXT,
      category TEXT,
      source TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await db.run(`
    CREATE TABLE IF NOT EXISTS buyers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      domain TEXT,
      city TEXT,
      category TEXT,
      source TEXT,
      score INTEGER DEFAULT 0,
      active INTEGER DEFAULT 1,
      last_sent_at DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  console.log("? Buyers tables ready");
  process.exit(0);
}

migrate().catch(err => {
  console.error("? Migration failed", err);
  process.exit(1);
});
