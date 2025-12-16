const db = require("./database.cjs");

async function run() {
  const cols = await db.all(
    "PRAGMA table_info(outreach_log)"
  );
  console.table(cols.map(c => ({
    name: c.name,
    type: c.type,
    default: c.dflt_value
  })));
}

run().catch(console.error);
