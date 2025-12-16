"use strict";

/**
 * Convert misclassified business leads
 * seeker -> business (safe rules only)
 */

const db = require("../db/database.cjs");

(async () => {
  try {
    console.log("CONVERTING EXISTING BUSINESS LEADS");

    const result = await db.run(`
      UPDATE leads
      SET entity_type = 'business'
      WHERE entity_type != 'business'
        AND (
          url IS NOT NULL
          OR phones IS NOT NULL
          OR source IN ('google','maps','places')
          OR title LIKE '%Roof%'
          OR title LIKE '%roof%'
          OR title LIKE '%Roofing%'
          OR title LIKE '%Construction%'
          OR title LIKE '%LLC%'
          OR title LIKE '%Inc%'
        )
    `);

    console.log("BUSINESS CONVERSION COMPLETE");
    process.exit(0);

  } catch (err) {
    console.error("CONVERSION FAILED:", err.message);
    process.exit(1);
  }
})();
