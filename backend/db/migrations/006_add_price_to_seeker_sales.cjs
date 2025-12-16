const db = require("../database.cjs");

async function migrate() {
  console.log("?? Ensuring seeker_sales.price column exists...");

  await db.run(`
    ALTER TABLE seeker_sales
    ADD COLUMN price INTEGER
  `).catch(() => {
    console.log("? price column already exists");
  });

  console.log("? seeker_sales.price ready");
}

migrate()
  .then(() => process.exit(0))
  .catch(err => {
    console.error("MIGRATION ERROR:", err);
    process.exit(1);
  });
