const db = require("./database.cjs");

async function fix() {
  console.log("?? Normalizing categories and cities...");

  await db.run(
    "UPDATE leads SET category = 'roofing contractor' WHERE category IS NULL"
  );

  await db.run(
    "UPDATE buyers SET category = 'roofing contractor' WHERE category IS NULL"
  );

  await db.run(
    "UPDATE leads SET city = 'Dallas TX' WHERE city LIKE '%Dallas%'"
  );

  await db.run(
    "UPDATE buyers SET city = 'Dallas TX' WHERE city LIKE '%Dallas%'"
  );

  console.log("? Categories & cities normalized");
}

fix().catch(console.error);
