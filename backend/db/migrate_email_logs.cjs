"use strict";

/**
 * One-time migration
 * Creates email_logs table if missing
 */

const db = require("./database.cjs");

(async () => {
  try {
    console.log("RUNNING EMAIL LOG MIGRATION");

    await db.run(`
      CREATE TABLE IF NOT EXISTS email_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        recipient TEXT,
        subject TEXT,
        status TEXT,
        error TEXT,
        created_at TEXT
      )
    `);

    console.log("EMAIL_LOGS TABLE READY");
    process.exit(0);

  } catch (err) {
    console.error("MIGRATION FAILED:", err.message);
    process.exit(1);
  }
})();
