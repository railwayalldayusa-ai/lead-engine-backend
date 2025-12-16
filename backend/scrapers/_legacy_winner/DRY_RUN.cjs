const run = require("./run-s1.cjs");

(async () => {
  console.log("=== DRY RUN LEGACY SCRAPER ===");
  const results = await run({ dryRun: true });
  console.log("SCRAPED ITEMS:", Array.isArray(results) ? results.length : results);
  process.exit(0);
})();
