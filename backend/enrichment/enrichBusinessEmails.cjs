"use strict";

/**
 * Email enrichment for businesses
 * Generates safe fallback emails
 */

const db = require("../db/database.cjs");

function guessEmails(domain) {
  if (!domain) return [];
  domain = domain.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return [
    "info@" + domain,
    "contact@" + domain,
    "sales@" + domain
  ];
}

(async () => {
  try {
    console.log("ENRICHING BUSINESS EMAILS");

    const businesses = await db.all(`
      SELECT id, url
      FROM leads
      WHERE entity_type = 'business'
        AND emails IS NULL
        AND url IS NOT NULL
    `);

    for (const b of businesses) {
      const emails = guessEmails(b.url).join(",");

      await db.run(
        "UPDATE leads SET emails = ? WHERE id = ?",
        [emails, b.id]
      );
    }

    console.log("EMAIL ENRICHMENT COMPLETE");
    process.exit(0);

  } catch (err) {
    console.error("ENRICHMENT FAILED:", err.message);
    process.exit(1);
  }
})();
