const db = require("../database.cjs");

(async () => {
  console.log("?? Adding buyer auto-topup fields...");

  const stmts = [
    "ALTER TABLE buyers ADD COLUMN stripe_customer_id TEXT",
    "ALTER TABLE buyers ADD COLUMN stripe_payment_method_id TEXT",
    "ALTER TABLE buyers ADD COLUMN auto_topup_enabled INTEGER DEFAULT 0",
    "ALTER TABLE buyers ADD COLUMN auto_topup_threshold INTEGER DEFAULT 5000",
    "ALTER TABLE buyers ADD COLUMN auto_topup_amount INTEGER DEFAULT 20000"
  ];

  for (const sql of stmts) {
    try {
      await db.run(sql);
    } catch (e) {
      if (!e.message.includes("duplicate column")) throw e;
    }
  }

  console.log("? buyer auto-topup ready");
})();
