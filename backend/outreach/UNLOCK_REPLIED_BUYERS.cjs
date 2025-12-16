const db = require("../db/database.cjs");

(async () => {
  console.log("=== UNLOCK REPLIED BUYERS ===");

  const result = await db.run(`
    UPDATE outreach_log
    SET last_sent_at = datetime('now', '-3 days')
    WHERE buyer_replied = 1
  `);

  console.log("DONE");
  process.exit(0);
})();
