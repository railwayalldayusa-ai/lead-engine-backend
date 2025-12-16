const db = require("../database.cjs");

(async () => {
  console.log("?? Creating seeker_leads table (if missing)...");

  await db.run(`
    CREATE TABLE IF NOT EXISTS seeker_leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      source TEXT,
      platform TEXT,
      category TEXT,
      city TEXT,
      content TEXT,
      url TEXT,
      created_at TEXT
    )
  `);

  console.log("? seeker_leads table ready");
  process.exit(0);
})().catch(e => {
  console.error(e);
  process.exit(1);
});
