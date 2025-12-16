const db = require("../database.cjs");

async function migrate() {
  await db.run("ALTER TABLE buyers ADD COLUMN stripe_customer_id TEXT").catch(()=>{});
  await db.run("ALTER TABLE buyers ADD COLUMN prepaid_cents INTEGER DEFAULT 0").catch(()=>{});
  await db.run("ALTER TABLE buyers ADD COLUMN stripe_status TEXT DEFAULT 'inactive'").catch(()=>{});
  console.log("? stripe fields ready");
}

migrate().catch(console.error);
