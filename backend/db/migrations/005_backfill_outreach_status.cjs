const db = require("../database.cjs");

async function run() {
  console.log("?? Backfilling outreach_log.status...");

  await db.run(
    "UPDATE outreach_log SET status = 'sent' WHERE status IS NULL"
  );

  console.log("? Backfill complete");
}

run().catch(console.error);
