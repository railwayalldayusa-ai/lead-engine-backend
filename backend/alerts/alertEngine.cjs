const db = require("../db/database.cjs");
const sendAlert = require("./sendAlert.cjs");

(async () => {
  console.log("=== ALERT ENGINE RUN ===");
  await db.all("SELECT 1"); // init

  const stats = await db.all(
    "SELECT COUNT(*) total, SUM(CASE WHEN status='sold' THEN 1 ELSE 0 END) sold FROM seeker_sales"
  );
  const { total, sold } = stats[0];
  const sellThrough = total > 0 ? sold / total : 0;

  if (sellThrough >= 0.45) {
    await sendAlert(
      "CITY EXPANSION READY",
      `Sell-through ${(sellThrough*100).toFixed(1)}%. Safe to launch next city.`
    );
  }

  const lowBuyers = await db.all(
    "SELECT id, balance_cents FROM buyers WHERE active=1 AND balance_cents < 5000"
  );

  for (const b of lowBuyers) {
    await sendAlert(
      "BUYER LOW BALANCE",
      `Buyer ${b.id} balance low: $${(b.balance_cents/100).toFixed(2)}`
    );
  }

  const stalled = await db.all(
    "SELECT COUNT(*) c FROM seeker_sales WHERE status='available'"
  );

  if (stalled[0].c > 2000) {
    await sendAlert(
      "INVENTORY STALL",
      `${stalled[0].c} leads available. Consider funding buyers or lowering price.`
    );
  }

  console.log("=== ALERT ENGINE COMPLETE ===");
  process.exit(0);
})();
