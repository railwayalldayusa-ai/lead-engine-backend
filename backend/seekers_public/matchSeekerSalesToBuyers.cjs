const db = require("../db/database.cjs");
const evaluateBuyerState = require("../buyers/evaluateBuyerState.cjs");
const STATES = require("../buyers/buyerStates.cjs");

(async () => {
  console.log("=== MATCHING SEEKER SALES TO BUYERS (STATE MACHINE) ===");

  const seekers = await db.all(
    "SELECT * FROM seeker_sales WHERE status = 'available'"
  );

  let sold = 0;
  let skipped = 0;

  for (const s of seekers) {
    try {
      const buyer = await db.get(
        "SELECT * FROM buyers WHERE active = 1 ORDER BY balance_cents DESC LIMIT 1"
      );

      if (!buyer) {
        skipped++;
        continue;
      }

      const state = evaluateBuyerState(buyer, s.price_cents);

      if (state === STATES.EXHAUSTED) {
        skipped++;
        continue;
      }

      if (buyer.balance_cents < s.price_cents) {
        skipped++;
        continue;
      }

      await db.run(
        "UPDATE buyers SET balance_cents = balance_cents - ? WHERE id = ?",
        [s.price_cents, buyer.id]
      );

      await db.run(
        "UPDATE seeker_sales SET status = 'sold', buyer_id = ? WHERE id = ?",
        [buyer.id, s.id]
      );

      await db.run(
        "UPDATE buyers SET last_state = ? WHERE id = ?",
        [state, buyer.id]
      );

      sold++;

    } catch (err) {
      skipped++;
    }
  }

  console.log("sold:", sold, "skipped:", skipped);
})();
