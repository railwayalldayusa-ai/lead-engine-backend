const db = require("../db/database.cjs");
const craigslist = require("./sources/craigslistWanted.cjs");
const reddit = require("./sources/redditSearch.cjs");
const search = require("./sources/searchIntent.cjs");

const CITIES = [
  "Dallas TX",
  "Fort Worth TX",
  "Houston TX",
  "Austin TX",
  "San Antonio TX",
  "Phoenix AZ"
];

const CATEGORIES = [
  "roofing",
  "hvac",
  "plumbing",
  "electrical",
  "handyman"
];

(async () => {
  console.log("=== UPGRADED SEEKER SCRAPE ===");
  await db.all("SELECT 1");

  for (const city of CITIES) {
    for (const cat of CATEGORIES) {
      let total = 0;

      try { total += await craigslist(cat, city); } catch {}
      try { total += await reddit(cat, city); } catch {}
      try { total += await search(cat, city); } catch {}

      console.log(`SEEKERS | ${city} | ${cat} | ${total}`);
    }
  }

  console.log("=== SCRAPE COMPLETE ===");
})();
