const db = require("./database.cjs");

async function run() {
  const rows = await db.all(
    "SELECT category, COUNT(*) count FROM leads GROUP BY category ORDER BY count DESC"
  );
  console.table(rows);
}

run().catch(console.error);
