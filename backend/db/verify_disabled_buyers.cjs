const db = require("./database.cjs");

async function verify() {
  const rows = await db.all(
    "SELECT email, active FROM buyers WHERE active = 0"
  );

  console.log("Disabled buyers:");
  console.table(rows);
}

verify().catch(console.error);
