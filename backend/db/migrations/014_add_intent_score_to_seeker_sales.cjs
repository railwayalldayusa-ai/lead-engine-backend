const db = require("../database.cjs");

(async () => {
  console.log("=== MIGRATION: add intent_score to seeker_sales ===");

  try {
    await db.run(`
      ALTER TABLE seeker_sales
      ADD COLUMN intent_score INTEGER DEFAULT 50
    `);
  } catch (e) {
    if (!e.message.includes("duplicate")) throw e;
  }

  console.log("intent_score column ready");
})();
