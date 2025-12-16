"use strict";

/**
 * Google Places Business Scraper
 * - Roofing businesses only
 * - entity_type = business
 * - Safe re-runs (hash dedupe)
 */

require("dotenv").config();

const axios = require("axios");
const crypto = require("crypto");
const db = require("../db/database.cjs");

const API_KEY = process.env.GOOGLE_PLACES_API_KEY;
const QUERY = "roofing contractor";
const LOCATION = "McKinney, TX";

function hashLead(name, website) {
  return crypto
    .createHash("sha256")
    .update((name + (website || "")).toLowerCase())
    .digest("hex");
}

(async () => {
  try {
    console.log("GOOGLE PLACES BUSINESS SCRAPE START");

    const search = await axios.get(
      "https://maps.googleapis.com/maps/api/place/textsearch/json",
      {
        params: {
          query: QUERY + " " + LOCATION,
          key: API_KEY
        }
      }
    );

    for (const place of search.data.results) {
      const details = await axios.get(
        "https://maps.googleapis.com/maps/api/place/details/json",
        {
          params: {
            place_id: place.place_id,
            fields: "name,website,formatted_phone_number",
            key: API_KEY
          }
        }
      );

      const d = details.data.result;
      const hash = hashLead(d.name, d.website);

      await db.run(
        `
        INSERT OR IGNORE INTO leads (
          title,
          url,
          phones,
          emails,
          source,
          entity_type,
          hash,
          created_at
        ) VALUES (?, ?, ?, NULL, 'google', 'business', ?, datetime('now'))
        `,
        [
          d.name,
          d.website || null,
          d.formatted_phone_number || null,
          hash
        ]
      );
    }

    console.log("GOOGLE PLACES BUSINESS SCRAPE COMPLETE");
    process.exit(0);

  } catch (err) {
    console.error("PLACES SCRAPE FAILED:", err.message);
    process.exit(1);
  }
})();
