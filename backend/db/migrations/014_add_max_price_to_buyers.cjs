const db = require("../database.cjs");

(async () => {
  console.log("Adding buyers.max_price_cents if missing...");

  try {
    await db.run(
      "ALTER TABLE buyers ADD COLUMN max_price_cents INTEGER"
    );
  } catch (e) {
    if (!e.message.includes("duplicate")) {
      throw e;
    }
  }

  console.log("buyers.max_price_cents ready");
})();
