const db = require("./database.cjs");

async function run() {
  await db.run(
    "UPDATE buyers SET prepaid_cents = prepaid_cents + 10000 WHERE tier='starter'"
  );
  await db.run(
    "UPDATE buyers SET prepaid_cents = prepaid_cents + 25000 WHERE tier='pro'"
  );
  console.log("?? balances topped up");
}

run().catch(console.error);
