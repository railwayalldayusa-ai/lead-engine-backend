require("dotenv").config({
  path: require("path").join(__dirname, "..", "..", ".env")
});

const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const scrapeGoogle = require("./google/google.scraper.cjs");
const normalize = require("./normalize.cjs");
const dedupe = require("./dedupe.cjs");

const db = new sqlite3.Database(
  path.join(__dirname, "..", "db", "leads.db")
);

(async () => {
  console.log("[S2] Starting Google Places scrape…");

  if (!process.env.GOOGLE_PLACES_API_KEY) {
    console.error("[S2] GOOGLE_PLACES_API_KEY NOT LOADED");
    process.exit(1);
  }

  let raw = [];

  try {
    raw = await scrapeGoogle();
  } catch (e) {
    console.error("[S2] Failed:", e.message);
  }

  const clean = dedupe(raw).map(normalize);
  let inserted = 0;

  for (const l of clean) {
    await new Promise(res => {
      db.run(
        `
        INSERT OR IGNORE INTO leads
        (source, type, city, category, description, urgency, url, locked, price_cents, currency)
        VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
        `,
        [
          l.source,
          l.type,
          l.city,
          l.category,
          l.description,
          l.urgency,
          l.url,
          l.price_cents,
          l.currency
        ],
        function () {
          if (this.changes) inserted++;
          res();
        }
      );
    });
  }

  console.log(`[S2] Inserted ${inserted} Google leads`);
  db.close();
})();
