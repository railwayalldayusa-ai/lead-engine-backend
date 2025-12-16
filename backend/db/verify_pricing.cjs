const db = require("./database.cjs");

async function verify() {
  const rows = await db.all(
    "SELECT tier, COUNT(*) count, MIN(price_per_lead) min_price, MAX(max_daily) max_daily FROM buyers GROUP BY tier"
  );
  console.table(rows);
}

verify().catch(console.error);
