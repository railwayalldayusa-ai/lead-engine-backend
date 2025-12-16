const db = require("../db/database.cjs");

console.log("=== PRICING SEEKERS (INTENT + SCARCITY) ===");

(async () => {
  const seekers = await db.all(
    "SELECT id, category, city, intent_score FROM seeker_sales WHERE price_cents IS NULL"
  );

  let priced = 0;

  for (const s of seekers) {
    const [{ c }] = await db.all(
      "SELECT COUNT(*) c FROM seeker_sales WHERE status='available' AND category=? AND city=?",
      [s.category, s.city]
    );

    let scarcity = 1;
    if (c < 50) scarcity = 1.15;
    if (c < 25) scarcity = 1.35;
    if (c < 10) scarcity = 1.6;

    let intent = 1;
    if (s.intent_score >= 80) intent = 1.45;
    else if (s.intent_score >= 65) intent = 1.25;

    let price = Math.round((3000 * scarcity * intent) / 100) * 100;

    await db.run(
      "UPDATE seeker_sales SET price_cents=? WHERE id=?",
      [price, s.id]
    );

    priced++;
  }

  console.log("Priced:", priced);
})();
