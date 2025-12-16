const fetch = require("node-fetch");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const cfg = require("./google-buyers.config.cjs");

const API_KEY = process.env.GOOGLE_PLACES_API_KEY;
const DB_PATH = path.join(__dirname, "..", "..", "..", "db", "leads.db");

async function nearby(city) {
  const url =
    `https://maps.googleapis.com/maps/api/place/nearbysearch/json` +
    `?location=${city.lat},${city.lng}` +
    `&radius=${cfg.radius}` +
    `&keyword=${encodeURIComponent(cfg.keyword)}` +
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

async function run() {
  if (!API_KEY) {
    console.log("[BUYERS] GOOGLE_PLACES_API_KEY missing");
    return;
  }

  const db = new sqlite3.Database(DB_PATH);
  let inserted = 0;

  for (const city of cfg.cities) {
    const places = await nearby(city);

    for (const p of places) {
      if (!p.place_id) continue;

      const info = await details(p.place_id);
      if (!info || !info.website) continue;

      const domain = info.website
        .replace(/^https?:\/\//, "")
        .split("/")[0];

      if (!domain.includes(".")) continue;

      const email = `info@${domain}`;

      db.run(
        `INSERT OR IGNORE INTO buyers
         (business_name, email, city, source, created_at)
         VALUES (?, ?, ?, ?, datetime('now'))`,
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
  }, 1500);
}

module.exports = run;
