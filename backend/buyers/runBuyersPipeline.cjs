require("dotenv").config();
const db = require("../db/database.cjs");
const scrapeGoogleBuyers = require("./scrapeGoogleBuyers.cjs");
const cities = require("../config/cities.cjs");

async function run() {
  console.log("===================================");
  console.log("?? BUYERS PIPELINE (MULTI-CITY)");
  console.log("===================================");

  for (const city of cities) {
    console.log("?? City:", city);

    await scrapeGoogleBuyers({
      city,
      keyword: "roofing contractor"
    });
  }

  const rows = await db.all(
    "SELECT COUNT(*) AS total FROM buyers_raw"
  );

  console.log(`?? buyers_raw total: ${rows[0].total}`);
  console.log("? BUYERS PIPELINE COMPLETE");
}

run().catch(console.error);
