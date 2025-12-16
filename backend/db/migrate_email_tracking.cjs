"use strict";

const db = require("./database.cjs");

(async () => {
  console.log("RUNNING EMAIL TRACKING MIGRATION");

  await db.run(`
    ALTER TABLE email_logs ADD COLUMN replied INTEGER DEFAULT 0
  `).catch(() => {});

  await db.run(`
    ALTER TABLE email_logs ADD COLUMN interest_level TEXT
  `).catch(() => {});

  await db.run(`
    ALTER TABLE email_logs ADD COLUMN replied_at DATETIME
  `).catch(() => {});

  console.log("EMAIL TRACKING READY");
  process.exit(0);
})();
