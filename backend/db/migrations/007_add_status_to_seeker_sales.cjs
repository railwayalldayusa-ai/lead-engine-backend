const db = require("../database.cjs");

async function migrate() {
  console.log("?? Ensuring seeker_sales.status column exists...");

  await db.run(`
    ALTER TABLE seeker_sales
    ADD COLUMN status TEXT DEFAULT 'pending'
  `).catch(() => {
    console.log("? status column already exists");
  });

  console.log("? seeker_sales.status ready");
}

migrate()
  .then(() => process.exit(0))
  .catch(err => {
    console.error("MIGRATION ERROR:", err);
    process.exit(1);
  });
