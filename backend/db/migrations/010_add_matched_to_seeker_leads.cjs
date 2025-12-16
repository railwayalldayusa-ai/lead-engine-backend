const db = require("../database.cjs");

async function migrate() {
  console.log("?? Ensuring seeker_leads.matched column exists...");

  await db.run(`
    ALTER TABLE seeker_leads
    ADD COLUMN matched INTEGER DEFAULT 0
  `).catch(() => {
    console.log("? seeker_leads.matched already exists");
  });

  console.log("? seeker_leads.matched ready");
}

migrate()
  .then(() => process.exit(0))
  .catch(err => {
    console.error("MIGRATION ERROR:", err);
    process.exit(1);
  });
