const db = require("../database.cjs");

(async () => {
  console.log("Adding buyers.preferred_categories if missing...");

  try {
    await db.run(
      "ALTER TABLE buyers ADD COLUMN preferred_categories TEXT"
    );
  } catch (e) {
    if (!e.message.includes("duplicate")) {
      throw e;
    }
  }

  console.log("buyers.preferred_categories ready");
})();
