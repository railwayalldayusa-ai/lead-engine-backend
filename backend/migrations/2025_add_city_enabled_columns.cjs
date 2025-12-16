const db = require("../db/database.cjs");

(async () => {
  const cols = await db.all("PRAGMA table_info(seeker_sales)");
  const names = cols.map(c => c.name);

  if (!names.includes("city_enabled")) {
    await db.run("ALTER TABLE seeker_sales ADD COLUMN city_enabled INTEGER DEFAULT 1");
    console.log("added city_enabled");
  }

  if (!names.includes("city_launched_at")) {
    await db.run("ALTER TABLE seeker_sales ADD COLUMN city_launched_at TEXT");
    console.log("added city_launched_at");
  }

  console.log("city expansion columns ready");
})();
