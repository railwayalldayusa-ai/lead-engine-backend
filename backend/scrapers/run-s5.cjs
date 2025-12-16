const scrapeReddit = require("./reddit/index.cjs");
const config = require("./reddit/reddit.config.cjs");
const db = require("../db/database.cjs");

const COMMIT = process.argv.includes("--commit");

(async () => {
  console.log("[S5] Starting Reddit expansion scrape…");

  if (!COMMIT) {
    console.log("=================================================");
    console.log("??  DRY RUN MODE — NO DATABASE WRITES");
    console.log("??  To commit, you MUST run:");
    console.log("??     node run-s5.cjs --commit");
    console.log("=================================================");
  }

  const results = await scrapeReddit(config);

  if (!Array.isArray(results)) {
    console.error("[S5] ERROR: Reddit scraper did not return an array");
    process.exit(1);
  }

  console.log(`[S5] Scraped ${results.length} leads`);

  if (!COMMIT) {
    console.log("[S5] DRY RUN COMPLETE — NOTHING WRITTEN");
    process.exit(0);
  }

  console.log("[S5] COMMIT MODE ENABLED — WRITING TO DB");

  let inserted = 0;

  for (const lead of results) {
    try {
      await db.run(
        `
        INSERT OR IGNORE INTO leads
        (source, title, description, city, urgency, url)
        VALUES (?, ?, ?, ?, ?, ?)
        `,
        [
          lead.source || "reddit",
          lead.title || "",
          lead.description || "",
          lead.city || "",
          lead.urgency || 0,
          lead.url || ""
        ]
      );
      inserted++;
    } catch (_) {}
  }

  console.log(`[S5] Inserted ${inserted} new leads`);
  process.exit(0);
})();
