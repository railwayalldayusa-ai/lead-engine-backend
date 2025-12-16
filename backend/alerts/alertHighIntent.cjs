const db = require("../db/database.cjs");
const sendBuyerAlert = require("./sendBuyerAlert.cjs");

console.log("=== HIGH-INTENT ALERT SCAN ===");

(async () => {
  const leads = await db.all(
    `SELECT id, category, city, price_cents
     FROM seeker_sales
     WHERE status = 'available'
       AND intent_score >= 75
       AND alerted IS NULL`
  );

  console.log("High-intent leads:", leads.length);

  for (const lead of leads) {
    const buyers = await db.all(
      `SELECT id FROM buyers
       WHERE active = 1
         AND balance_cents >= ?
         AND (
           preferred_categories IS NULL
           OR preferred_categories LIKE '%' || ? || '%'
         )
         AND (
           preferred_cities IS NULL
           OR preferred_cities LIKE '%' || ? || '%'
         )`,
      [lead.price_cents, lead.category, lead.city]
    );

    for (const buyer of buyers) {
      await sendBuyerAlert({
        buyer_id: buyer.id,
        category: lead.category,
        city: lead.city,
        price_cents: lead.price_cents
      });
    }

    await db.run(
      "UPDATE seeker_sales SET alerted = 1 WHERE id = ?",
      [lead.id]
    );
  }

  console.log("Alert scan complete");
})();
