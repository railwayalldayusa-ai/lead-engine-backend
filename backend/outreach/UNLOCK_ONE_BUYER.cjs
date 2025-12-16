const db = require("../db/database.cjs");

(async () => {
  console.log("=== UNLOCK ONE BUYER ===");

  await db.run(`
    UPDATE outreach_log
    SET last_sent_at = datetime('now', '-3 days')
    WHERE buyer_id = 37
  `);

  console.log("UNLOCKED buyer_id = 37");
  process.exit(0);
})();
