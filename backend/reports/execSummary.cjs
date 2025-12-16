"use strict";

/**
 * Executive Summary
 * One-line business snapshot
 */

const db = require("../db/database.cjs");

(async () => {
  try {
    const leads = await db.all("SELECT COUNT(*) AS total FROM leads");
    const sent = await db.all(
      "SELECT COUNT(*) AS count FROM email_logs WHERE status='sent'"
    ).catch(() => [{ count: 0 }]);
    const failed = await db.all(
      "SELECT COUNT(*) AS count FROM email_logs WHERE status='failed'"
    ).catch(() => [{ count: 0 }]);

    console.log("LEADS:", leads[0].total);
    console.log("EMAILS SENT:", sent[0].count);
    console.log("EMAILS FAILED:", failed[0].count);

  } catch (err) {
    console.error("SUMMARY FAILED:", err.message);
    process.exit(1);
  }
})();
