const db = require("../db/database.cjs");

(async () => {
  await db.run(`
    CREATE TABLE IF NOT EXISTS alerts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT,
      message TEXT,
      meta TEXT,
      created_at TEXT
    )
  `);
  console.log("alerts table ready");
})();
