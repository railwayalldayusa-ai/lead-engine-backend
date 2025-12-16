const db = require("../database.cjs");

async function migrate() {
  console.log("?? Fixing seeker_sales.price_cents...");

  // Ensure column exists (safe if already there)
  await db.run(`
    ALTER TABLE seeker_sales
    ADD COLUMN price_cents INTEGER
  `).catch(() => {
    console.log("? price_cents column already exists");
  });

  // Backfill any NULL values
  await db.run(`
    UPDATE seeker_sales
    SET price_cents = COALESCE(price_cents, 6000)
  `);

  console.log("? seeker_sales.price_cents ready");
}

migrate()
  .then(() => process.exit(0))
  .catch(err => {
    console.error("MIGRATION ERROR:", err);
    process.exit(1);
  });
