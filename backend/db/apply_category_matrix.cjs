const db = require("./database.cjs");
const categories = require("../config/categories.cjs");

async function run() {
  const buyers = await db.all("SELECT id FROM buyers WHERE active=1");

  for (const buyer of buyers) {
    for (const [category, cfg] of Object.entries(categories)) {
      await db.run(
        `
        INSERT OR IGNORE INTO buyer_categories
        (buyer_id, category, price_per_lead, max_daily)
        VALUES (?,?,?,?)
        `,
        [buyer.id, category, cfg.price_per_lead, cfg.max_daily]
      );
    }
  }

  console.log("? category matrix applied");
}

run().catch(console.error);
