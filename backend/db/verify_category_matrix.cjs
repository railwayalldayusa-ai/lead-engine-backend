const db = require("./database.cjs");

async function run() {
  const rows = await db.all(`
    SELECT category, COUNT(*) buyers, AVG(price_per_lead) avg_price
    FROM buyer_categories
    GROUP BY category
  `);
  console.table(rows);
}

run().catch(console.error);
