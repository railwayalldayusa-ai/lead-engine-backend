const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// EXPLICIT FILE PATHS — NO FOLDER RESOLUTION
const scrapeReddit = require("./reddit/index.cjs");
const scrapeCraigslist = require("./craigslist/craigslist.scraper.cjs");
const normalize = require("./normalize.cjs");
const dedupe = require("./dedupe.cjs");

const DB_PATH = path.join(__dirname, "..", "..", "db", "leads.db");

module.exports = async function run(options = {}) {
  console.log("[S1] Starting scrape…");

  const redditLeads = await scrapeReddit(options);
  const clLeads = await scrapeCraigslist(options);

  const combined = [...redditLeads, ...clLeads];
  const normalized = normalize(combined);
  const unique = dedupe(normalized);

  if (options.dryRun) {
    return unique;
  }

  const db = new sqlite3.Database(DB_PATH);
  for (const lead of unique) {
    db.run(
      `INSERT OR IGNORE INTO leads
       (source, title, description, city, urgency, url)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        lead.source,
        lead.title,
        lead.description,
        lead.city,
        lead.urgency || 0,
        lead.url
      ]
    );
  }
  db.close();

  return unique;
};
