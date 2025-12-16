const axios = require("axios");
const db = require("../db/database.cjs");

const GOOGLE_KEY = process.env.GOOGLE_PLACES_API_KEY;

if (!GOOGLE_KEY) {
  console.error("? GOOGLE_PLACES_API_KEY missing");
  process.exit(1);
}

async function scrapeGoogleBuyers({ city, keyword }) {
  console.log(`?? Scraping Google buyers: ${keyword} in ${city}`);

  const url = "https://maps.googleapis.com/maps/api/place/textsearch/json";

  const res = await axios.get(url, {
    params: {
      query: `${keyword} in ${city}`,
      key: GOOGLE_KEY,
    },
  });

  if (!res.data.results) {
    console.log("?? No results");
    return;
  }

  for (const place of res.data.results) {
    const name = place.name || null;
    const address = place.formatted_address || null;
    const place_id = place.place_id || null;

    if (!name || !place_id) continue;

    await db.run(
      `
      INSERT OR IGNORE INTO buyers_raw
      (name, address, place_id, city, category, source)
      VALUES (?, ?, ?, ?, ?, 'google')
      `,
      [name, address, place_id, city, keyword]
    );
  }

  console.log(`? Google buyers scraped: ${res.data.results.length}`);
}

module.exports = scrapeGoogleBuyers;
