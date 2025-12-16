"use strict";

/**
 * Email Performance Report
 * Shows sent / failed / recent emails
 */

const db = require("../db/database.cjs");

(async () => {
  try {
    // Check for email tables
    const tables = await db.all(
      "SELECT name FROM sqlite_master WHERE type='table' AND name LIKE '%email%'"
    );

    if (!tables.length) {
      console.log("NO EMAIL LOG TABLE FOUND");
      process.exit(0);
    }

    console.log("EMAIL TABLES FOUND:");
    console.table(tables);

    // Status breakdown
    const status = await db.all(
      "SELECT status, COUNT(*) AS count FROM email_logs GROUP BY status"
    );

    console.log("EMAIL STATUS SUMMARY:");
    console.table(status);

    // Last 24 hours
    const recent = await db.all(`
      SELECT recipient, subject, status, created_at
      FROM email_logs
      WHERE created_at >= datetime('now','-1 day')
      ORDER BY created_at DESC
      LIMIT 20
    `);

    console.log("LAST 24 HOURS:");
    console.table(recent);

  } catch (err) {
    console.error("EMAIL REPORT FAILED:", err.message);
    process.exit(1);
  }
})();
