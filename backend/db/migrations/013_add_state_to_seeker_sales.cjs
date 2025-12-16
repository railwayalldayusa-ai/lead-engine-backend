const db = require("../database.cjs");

(async () => {
  console.log("?? Adding seeker_sales.state column if missing...");

  try {
    await db.run(`
      ALTER TABLE seeker_sales
      ADD COLUMN state TEXT
    `);
  } catch (e) {
    if (!e.message.includes("duplicate column")) {
      throw e;
    }
  }

  console.log("? seeker_sales.state ready");
})();
