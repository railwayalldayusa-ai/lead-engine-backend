const db = require("../db/database.cjs");

console.log("=== REPRICING AVAILABLE SEEKERS ===");

(async () => {
  const seekers = await db.all(
    "SELECT id, category, city, intent_score FROM seeker_sales WHERE status='available'"
  );

  let updated = 0;

  for (const s of seekers) {
    let base = 2800;

    if (s.intent_score >= 80) base = 4500;
    else if (s.intent_score >= 65) base = 3800;

    await db.run(
      "UPDATE seeker_sales SET price_cents=? WHERE id=?",
      [base, s.id]
    );

    updated++;
  }

  console.log("Updated:", updated);
})();
