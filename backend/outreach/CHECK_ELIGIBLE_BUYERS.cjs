const db = require("../db/database.cjs");

(async () => {
  console.log("=== CHECK ELIGIBLE BUYERS ===");

  const rows = await db.all(`
    SELECT b.id, b.email
    FROM buyers b
    WHERE b.id NOT IN (
      SELECT buyer_id
      FROM outreach_log
      WHERE last_sent_at > datetime('now', '-48 hours')
    )
  `);

  console.table(rows);
  console.log("ELIGIBLE:", rows.length);
  process.exit(0);
})();
