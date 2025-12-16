"use strict";

/**
 * Daily Production Report
 */

require("./start.cjs");

const db = require("../db/database.cjs");

(async () => {
  const leads = await db.all(
    "SELECT COUNT(*) AS total FROM leads"
  );

  const emails = await db.all(`
    SELECT status, COUNT(*) AS count
    FROM email_logs
    WHERE created_at >= datetime('now','-1 day')
    GROUP BY status
  `);

  console.log("===== DAILY REPORT =====");
  console.log("TOTAL LEADS:", leads[0].total);
  console.table(emails);

  process.exit(0);
})();
