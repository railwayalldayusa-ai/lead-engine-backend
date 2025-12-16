const db = require("../db/database.cjs");

(async () => {
  console.log("=== MIGRATION: add buyers.last_state ===");

  const columns = await db.all(
    "PRAGMA table_info(buyers)"
  );

  const exists = columns.some(c => c.name === "last_state");

  if (exists) {
    console.log("Column last_state already exists. Skipping.");
    process.exit(0);
  }

  await db.run(
    "ALTER TABLE buyers ADD COLUMN last_state TEXT"
  );

  console.log("Column last_state added successfully.");
  process.exit(0);
})();
