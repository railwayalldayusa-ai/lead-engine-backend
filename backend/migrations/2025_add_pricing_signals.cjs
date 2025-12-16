const db = require("../db/database.cjs");

(async () => {
  const cols = await db.all("PRAGMA table_info(seeker_sales)");
  const names = cols.map(c => c.name);

  if (!names.includes("price_version"))
    await db.run("ALTER TABLE seeker_sales ADD COLUMN price_version INTEGER DEFAULT 1");

  if (!names.includes("last_price_raise_at"))
    await db.run("ALTER TABLE seeker_sales ADD COLUMN last_price_raise_at TEXT");

  console.log("pricing signal columns ready");
})();
