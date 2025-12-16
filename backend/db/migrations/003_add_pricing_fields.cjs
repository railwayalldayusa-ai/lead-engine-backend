const db = require("../database.cjs");

async function migrate() {
  await db.run("ALTER TABLE buyers ADD COLUMN tier TEXT DEFAULT 'starter'").catch(()=>{});
  await db.run("ALTER TABLE buyers ADD COLUMN price_per_lead INTEGER DEFAULT 25").catch(()=>{});
  await db.run("ALTER TABLE buyers ADD COLUMN max_daily INTEGER DEFAULT 3").catch(()=>{});
  await db.run("ALTER TABLE buyers ADD COLUMN balance_cents INTEGER DEFAULT 0").catch(()=>{});
  console.log("? pricing fields ready");
}

migrate().catch(console.error);
