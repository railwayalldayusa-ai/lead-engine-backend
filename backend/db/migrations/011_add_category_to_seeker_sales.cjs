const db = require("../database.cjs");

(async () => {
  console.log("?? Adding seeker_sales.category column if missing...");

  try {
    await db.run(`
      ALTER TABLE seeker_sales
      ADD COLUMN category TEXT
    `);
  } catch (e) {
    if (!e.message.includes("duplicate column")) {
      throw e;
    }
  }

  console.log("? seeker_sales.category ready");
})();
