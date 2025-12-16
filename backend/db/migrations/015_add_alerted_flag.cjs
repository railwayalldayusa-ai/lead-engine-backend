const db = require("../database.cjs");

(async () => {
  console.log("=== MIGRATION: add alerted flag ===");

  try {
    await db.run(`
      ALTER TABLE seeker_sales
      ADD COLUMN alerted INTEGER
    `);
  } catch (e) {
    if (!e.message.includes("duplicate")) throw e;
  }

  console.log("alerted column ready");
})();
