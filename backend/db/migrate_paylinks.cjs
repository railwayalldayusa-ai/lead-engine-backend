"use strict";

const db = require("./database.cjs");

(async () => {
  await db.run(`
    ALTER TABLE email_logs ADD COLUMN pay_link_sent DATETIME
  `).catch(() => {});

  console.log("PAY LINK FLAG READY");
  process.exit(0);
})();
