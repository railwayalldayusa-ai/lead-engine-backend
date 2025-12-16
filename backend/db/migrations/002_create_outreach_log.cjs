const db = require("../database.cjs");

async function migrate() {
  await db.run(`
    CREATE TABLE IF NOT EXISTS outreach_log (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      lead_id INTEGER,
      buyer_id INTEGER,
      sent_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      status TEXT,
      error TEXT,
      UNIQUE(lead_id, buyer_id)
    )
  `);

  console.log("? outreach_log ready");
}

migrate().catch(console.error);
