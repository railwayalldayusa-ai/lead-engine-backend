const db = require("../database.cjs");

(async () => {
  console.log("?? Creating seeker_sales table...");

  await db.run(`
    CREATE TABLE IF NOT EXISTS seeker_sales (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      seeker_id INTEGER NOT NULL,
      buyer_id INTEGER NOT NULL,
      price_cents INTEGER NOT NULL,
      sold_at TEXT DEFAULT (datetime('now')),
      UNIQUE(seeker_id, buyer_id)
    )
  `);

  console.log("? seeker_sales table ready");
  process.exit(0);
})().catch(err => {
  console.error("Migration failed:", err);
  process.exit(1);
});
