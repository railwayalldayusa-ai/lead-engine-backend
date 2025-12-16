require("dotenv").config({ path: "./backend/.env" });

const db = require("../db/database.cjs");
const canEmailBuyer = require("./canEmailBuyer.cjs");
const getSellableLeads = require("../pipeline/sellableLeads.cjs");
const reserveLeads = require("./reserveLeads.cjs");
const sendBuyerBatch = require("./sendBuyerBatch.cjs");

const BATCH_SIZE = 25;

(async () => {
  console.log("=== SELL PIPELINE START ===");

  const buyers = await db.all(`SELECT id, email FROM buyers`);

  for (const buyer of buyers) {
    const allowed = await canEmailBuyer(buyer.id);
    if (!allowed) {
      console.log(`LOCKED (48h): ${buyer.email}`);
      continue;
    }

    const leads = await getSellableLeads(BATCH_SIZE);
    if (leads.length === 0) {
      console.log("NO INVENTORY LEFT");
      break;
    }

    await reserveLeads(buyer.id, leads);
    await sendBuyerBatch(buyer, leads);

    console.log(`SENT ${leads.length} leads to ${buyer.email}`);
  }

  console.log("=== SELL PIPELINE END ===");
})();
