"use strict";

/**
 * Price leads for sale
 */

const db = require("../db/database.cjs");

(async () => {
  await db.run(`
    UPDATE leads
    SET price_cents = 2500
    WHERE entity_type = 'seeker'
      AND urgency >= 50
      AND price_cents IS NULL
  `);

  console.log("LEADS PRICED");
  process.exit(0);
})();
