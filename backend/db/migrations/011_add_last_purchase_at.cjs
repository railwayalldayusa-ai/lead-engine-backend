const db = require("../database.cjs");

(async () => {
  console.log("?? Ensuring buyers.last_purchase_at exists...");

  await db.run(`
    ALTER TABLE buyers
    ADD COLUMN last_purchase_at TEXT
  `).catch(() => {});

  console.log("? buyers.last_purchase_at ready");
})();
