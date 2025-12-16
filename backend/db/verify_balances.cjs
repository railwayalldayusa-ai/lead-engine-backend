const db = require("./database.cjs");

async function run() {
  const rows = await db.all(
    "SELECT email,prepaid_cents FROM buyers ORDER BY prepaid_cents DESC LIMIT 10"
  );
  console.table(rows);
}

run().catch(console.error);
