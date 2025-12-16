const db = require("../db/database.cjs");

(async () => {
  const cols = await db.all("PRAGMA table_info(buyers)");
  const names = cols.map(c => c.name);

  if (!names.includes("preferred_categories"))
    await db.run("ALTER TABLE buyers ADD COLUMN preferred_categories TEXT");

  if (!names.includes("preferred_cities"))
    await db.run("ALTER TABLE buyers ADD COLUMN preferred_cities TEXT");

  if (!names.includes("max_price_cents"))
    await db.run("ALTER TABLE buyers ADD COLUMN max_price_cents INTEGER");

  console.log("buyer preference columns ready");
})();
