const db = require("./database.cjs");

async function run() {
  await db.run(
    "UPDATE buyers SET city='Los Angeles CA' WHERE email='info@newviewroofing.com'"
  );
  console.log("Buyer moved to CA");
}

run().catch(console.error);
