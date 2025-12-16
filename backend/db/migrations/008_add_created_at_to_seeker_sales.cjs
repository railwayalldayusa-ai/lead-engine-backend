const db = require("../database.cjs");

async function migrate() {
  console.log("?? Ensuring seeker_sales.created_at column exists...");

  await db.run(`
    ALTER TABLE seeker_sales
    ADD COLUMN created_at TEXT
  `).catch(() => {
    console.log("? created_at column already exists");
  });

  await db.run(`
    UPDATE seeker_sales
    SET created_at = datetime('now')
    WHERE created_at IS NULL
  `);

  console.log("? seeker_sales.created_at ready");
}

migrate()
  .then(() => process.exit(0))
  .catch(err => {
    console.error("MIGRATION ERROR:", err);
    process.exit(1);
  });
