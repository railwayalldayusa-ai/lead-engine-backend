const db = require("../database.cjs");

(async () => {
  console.log("Adding buyers.preferred_cities if missing...");

  try {
    await db.run(
      "ALTER TABLE buyers ADD COLUMN preferred_cities TEXT"
    );
  } catch (e) {
    if (!e.message.includes("duplicate")) {
      throw e;
    }
  }

  console.log("buyers.preferred_cities ready");
})();
