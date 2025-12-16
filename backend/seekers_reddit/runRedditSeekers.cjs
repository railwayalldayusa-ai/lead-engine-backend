const scrapeReddit = require("./redditScraper.cjs");
const saveSeeker = require("./saveSeeker.cjs");
const config = require("./redditConfig.cjs");

(async () => {
  console.log("=== REDDIT SEEKER SCRAPER ===");

  const categories = ["roofing", "hvac", "plumbing"];

  for (const city of config.cities) {
    for (const cat of categories) {
      console.log(`>> Reddit seekers: ${cat} | ${city}`);

      const leads = await scrapeReddit(city, cat);

      for (const l of leads) {
        await saveSeeker(l);
      }

      console.log(`? Saved ${leads.length} Reddit seekers`);
    }
  }

  console.log("=== REDDIT SEEKERS COMPLETE ===");
})();
