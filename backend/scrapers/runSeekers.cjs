const db = require("../db/database.cjs");
const runPremiumSeekers = require("./seekers/premiumSeekers.cjs");
const runCraigslistSeekers = require("./seekers/craigslistSeeker.cjs");
const cities = require("../config/cities.generated.cjs");

const CATEGORIES = [
  "roofing contractor",
  "plumbing",
  "hvac",
  "electrical"
];

async function run() {
  console.log("=== RUN SEEKERS ORCHESTRATOR ===");
  await db._db;

  for (const cityState of cities) {
    const [city, state] = cityState.split(" ");

    for (const category of CATEGORIES) {
      console.log(`\n>> SEEKERS: ${category} | ${city} ${state}`);

      try {
        await runCraigslistSeekers({ city, state, category });
      } catch (e) {
        console.warn(`Craigslist error: ${e.message}`);
      }

      try {
        const premiumLeads = await runPremiumSeekers({
          city,
          state,
          category
        });

        console.log(
          `>> Premium leads: ${premiumLeads.length} for ${city} ${state}`
        );
      } catch (e) {
        console.warn(`Premium error: ${e.message}`);
      }
    }
  }

  console.log("\n=== SEEKERS COMPLETE ===");
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
