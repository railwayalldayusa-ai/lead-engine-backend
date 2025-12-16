const db = require("../database.cjs");

async function run() {
  console.log("?? Adding outreach_log.status column if missing...");

  await db.run(
    "ALTER TABLE outreach_log ADD COLUMN status TEXT DEFAULT 'sent'"
  ).catch(() => {
    console.log("?? status column already exists");
  });

  console.log("? outreach_log.status ready");
}

run().catch(console.error);
