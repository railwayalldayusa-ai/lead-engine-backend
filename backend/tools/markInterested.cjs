"use strict";

const db = require("../db/database.cjs");

const email = process.argv[2];
const level = process.argv[3] || "warm";

if (!email) {
  console.error("Usage: node markInterested.cjs email@domain.com hot|warm");
  process.exit(1);
}

(async () => {
  await db.run(
    `
    UPDATE email_logs
    SET replied = 1,
        interest_level = ?,
        replied_at = datetime('now')
    WHERE recipient = ?
    `,
    [level, email]
  );

  console.log("MARKED INTEREST:", email, level);
  process.exit(0);
})();
