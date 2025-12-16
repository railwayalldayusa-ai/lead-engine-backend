const db = require("../db/database.cjs");
const logAlert = require("./logAlert.cjs");

(async () => {
  const buyers = await db.all("SELECT * FROM buyers WHERE active = 1");

  for (const b of buyers) {
    if (b.balance_cents <= 0) {
      await logAlert("BUYER_EXHAUSTED", "Buyer wallet exhausted", { buyer_id: b.id });
    } else if (b.balance_cents < 5000) {
      await logAlert("BUYER_DEPLETING", "Buyer wallet low", { buyer_id: b.id });
    }
  }

  const inv = await db.get(
    "SELECT COUNT(*) c FROM seeker_sales WHERE status = 'available'"
  );

  if (inv.c < 50) {
    await logAlert("LOW_INVENTORY", "Inventory pressure detected", { available: inv.c });
  }
})();
