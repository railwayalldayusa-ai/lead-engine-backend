const db = require("./database.cjs");
const pricing = require("../config/pricing.cjs");

async function apply() {
  console.log("?? Applying pricing tiers...");

  for (const [tier, cfg] of Object.entries(pricing)) {
    await db.run(
      "UPDATE buyers SET price_per_lead=?, max_daily=? WHERE tier=?",
      [cfg.price_per_lead, cfg.max_daily, tier]
    );
  }

  console.log("? pricing applied");
}

apply().catch(console.error);
