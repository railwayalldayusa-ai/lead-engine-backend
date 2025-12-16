/**
 * scrapers/buyers/google-buyers.v2.cjs
 * ------------------------------------
 * REAL Google buyer acquisition
 * Uses Nearby Search + Place Details
 */

const fetch = require("node-fetch");
const sqlite3 = require("sqlite3").verbose();

const API_KEY = process.env.GOOGLE_PLACES_API_KEY;
if (!API_KEY) {
  console.error("[BUYERS] GOOGLE_PLACES_API_KEY missing");
  process.exit(1);
}

const db = new sqlite3.Database("db/leads.db");

const cities = [
  { name: "Dallas TX", lat: 32.7767, lng: -96.7970 },
  { name: "Fort Worth TX", lat: 32.7555, lng: -97.3308 },
  { name: "Plano TX", lat: 33.0198, lng: -96.6989 },
  { name: "McKinney TX", lat: 33.1972, lng: -96.6398 }
];

async function nearby(city) {
  const url =
    `https://maps.googleapis.com/maps/api/place/nearbysearch/json` +
    `?location=${city.lat},${city.lng}` +
    `&radius=25000` +
    `&keyword=roofing contractor` +
    `&key=${API_KEY}`;

  const res = await fetch(url);
  const json = await res.json();
  return json.results || [];
}

async function details(place_id) {
  const url =
    `https://maps.googleapis.com/maps/api/place/details/json` +
    `?place_id=${place_id}` +
    `&fields=name,website` +
    `&key=${API_KEY}`;

  const res = await fetch(url);
  const json = await res.json();
  return json.result || null;
}

(async () => {
  console.log("[BUYERS] Google Places v2 starting…");

  let inserted = 0;

  for (const city of cities) {
    const places = await nearby(city);

    for (const p of places) {
      if (!p.place_id) continue;

      const info = await details(p.place_id);
      if (!info || !info.website) continue;

      const domain = info.website
        .replace(/^https?:\/\//, "")
        .split("/")[0];

      const email = `info@${domain}`;

      db.run(
        `INSERT OR IGNORE INTO buyers
         (business_name, email, city, source)
         VALUES (?, ?, ?, ?)`,
        [info.name, email, city.name, "google_places"],
        function () {
          if (this.changes) inserted++;
        }
      );
    }
  }

  setTimeout(() => {
    console.log("[BUYERS] Inserted", inserted);
    db.close();
  }, 2000);
})();
