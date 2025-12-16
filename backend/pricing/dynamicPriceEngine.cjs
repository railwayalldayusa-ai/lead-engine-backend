const db = require("../db/database.cjs");
const rules = require("./priceRules.cjs");

(async () => {
  console.log("=== DYNAMIC PRICE ENGINE RUN ===");

  for (const category of Object.keys(rules)) {
    const r = rules[category];

    const rows = await db.all(
      `
      SELECT
        COUNT(*) AS total,
        SUM(CASE WHEN status = 'sold' THEN 1 ELSE 0 END) AS sold,
        MAX(price_cents) AS current_price,
        MAX(last_price_raise_at) AS last_raise
      FROM seeker_sales
      WHERE category = ?
      `,
      [category]
    );

    const stats = rows[0];
    if (!stats || stats.total === 0) continue;

    const sellThrough = stats.sold / stats.total;
    const now = Date.now();
    const lastRaise = stats.last_raise ? Date.parse(stats.last_raise) : 0;
    const cooldownMs = r.cooldown_minutes * 60 * 1000;

    if (sellThrough < r.raise_when_sell_through) continue;
    if (now - lastRaise < cooldownMs) continue;

    const current = stats.current_price || r.min;
    const next = Math.min(
      Math.max(current + r.step, r.min),
      r.max
    );

    if (next <= current) continue;

    await db.run(
      `
      UPDATE seeker_sales
      SET
        price_cents = ?,
        price_version = COALESCE(price_version, 1) + 1,
        last_price_raise_at = datetime('now')
      WHERE category = ?
        AND status = 'available'
      `,
      [next, category]
    );

    console.log(
      `PRICE RAISED | ${category} | ${current} → ${next}`
    );
  }

  console.log("=== PRICE ENGINE COMPLETE ===");
})();
