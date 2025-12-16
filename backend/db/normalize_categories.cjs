const db = require("./database.cjs");
const aliases = require("../config/category_aliases.cjs");

async function run() {
  console.log("?? Normalizing categories...");

  for (const [from, to] of Object.entries(aliases)) {
    await db.run(
      "UPDATE leads SET category=? WHERE category=?",
      [to, from]
    );
  }

  console.log("? Categories normalized");
}

run().catch(console.error);
