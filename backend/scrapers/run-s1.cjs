const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const scrapeReddit = require("./reddit/reddit.scraper.cjs");
const scrapeCraigslist = require("./craigslist/craigslist.scraper.cjs");
const normalize = require("./normalize.cjs");
const dedupe = require("./dedupe.cjs");

const db = new sqlite3.Database(path.join(__dirname, "..", "db", "leads.db"));

(async () => {
  console.log("[S1] Starting scrape…");

  let raw = [];

  try {
    raw = raw.concat(await scrapeReddit());
  } catch (e) {
    console.error("[Reddit] Failed:", e.message);
  }

  try {
    raw = raw.concat(await scrapeCraigslist());
  } catch (e) {
    console.error("[Craigslist] Failed:", e.message);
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

  console.log(`[S1] Inserted ${inserted} new leads`);
  db.close();
})();
