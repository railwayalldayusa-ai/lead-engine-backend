const db = require("../database.cjs");

async function migrate() {
  await db.run(`
    CREATE TABLE IF NOT EXISTS buyer_categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      buyer_id INTEGER,
      category TEXT,
      price_per_lead INTEGER,
      max_daily INTEGER,
      active INTEGER DEFAULT 1,
      UNIQUE(buyer_id, category)
    )
  `);

  console.log("? buyer_categories ready");
}

migrate().catch(console.error);
