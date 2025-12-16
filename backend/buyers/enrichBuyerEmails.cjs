const axios = require("axios");
const db = require("../db/database.cjs");

const GOOGLE_KEY = process.env.GOOGLE_PLACES_API_KEY;

async function getWebsiteFromPlace(place_id) {
  try {
    const res = await axios.get(
      "https://maps.googleapis.com/maps/api/place/details/json",
      {
        params: {
          place_id,
          fields: "website",
          key: GOOGLE_KEY
        },
        timeout: 6000
      }
    );
    return res.data?.result?.website || null;
  } catch {
    return null;
  }
}

function extractEmails(html) {
  const matches = html.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g);
  if (!matches) return [];
  return [...new Set(matches)];
}

async function enrich() {
  console.log("?? Buyer email enrichment starting...");

  const raws = await db.all(`
    SELECT * FROM buyers_raw
    WHERE place_id NOT IN (
      SELECT place_id FROM buyers WHERE place_id IS NOT NULL
    )
  `);

  console.log("?? Raw buyers to enrich:", raws.length);

  for (const r of raws) {
    try {
      const website = await getWebsiteFromPlace(r.place_id);
      if (!website) continue;

      let html;
      try {
        html = await axios.get(website, { timeout: 6000 }).then(r => r.data);
      } catch {
        continue;
      }

      const emails = extractEmails(html);
      if (!emails.length) continue;

      const email = emails[0];
      const domain = email.split("@")[1];

      await db.run(
        `
        INSERT OR IGNORE INTO buyers
        (name, email, domain, city, category, source, score, active, place_id)
        VALUES (?, ?, ?, ?, ?, ?, 10, 1, ?)
        `,
        [r.name, email, domain, r.city, r.category, r.source, r.place_id]
      );

      console.log("? Enriched:", email);
    } catch (e) {
      console.log("?? Skipped:", r.name);
    }
  }

  console.log("? Buyer enrichment complete");
}

module.exports = enrich;
