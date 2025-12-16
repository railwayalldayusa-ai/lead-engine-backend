"use strict";

/**
 * Business Lead Scraper (Google-style)
 * Inserts roofing companies as BUSINESS leads
 */

require("dotenv").config();

const crypto = require("crypto");
const db = require("../db/database.cjs");

/**
 * MOCK INPUT SOURCE
 * Replace this with your Google Places / scraper output
 */
const businesses = [
  {
    title: "McKinney Roofing Experts",
    url: "https://mckinneyroofingexperts.com",
    phones: "469-555-1234",
    emails: "info@mckinneyroofingexperts.com",
    city: "McKinney",
    zipcode: "75070",
    source: "google"
  }
];

function hashLead(b) {
  return crypto
    .createHash("sha256")
    .update((b.title + b.url).toLowerCase())
    .digest("hex");
}

(async () => {
  try {
    console.log("SCRAPING BUSINESS LEADS");

    for (const b of businesses) {
      const hash = hashLead(b);

      await db.run(
        `
        INSERT OR IGNORE INTO leads (
          title,
          url,
          phones,
          emails,
          city,
          zipcode,
          source,
          entity_type,
          hash,
          created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, 'business', ?, datetime('now'))
        `,
        [
          b.title,
          b.url,
          b.phones,
          b.emails,
          b.city,
          b.zipcode,
          b.source,
          hash
        ]
      );
    }

    console.log("BUSINESS SCRAPE COMPLETE");
    process.exit(0);

  } catch (err) {
    console.error("BUSINESS SCRAPE FAILED:", err.message);
    process.exit(1);
  }
})();
