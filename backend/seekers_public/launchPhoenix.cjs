const db = require("../db/database.cjs");
const cfg = require("../config/phoenixLaunch.cjs");

(async () => {
  console.log("=== PHOENIX AZ ROOFING ROLLOUT ===");

  const seekers = await db.all(
    `
    SELECT id, category
    FROM seeker_leads
    WHERE category = ?
    `,
    [cfg.categories[0]]
  );

  let inserted = 0;

  for (const s of seekers) {
    try {
      await db.run(
        `
        INSERT INTO seeker_sales (
          seeker_id,
          category,
          city,
          state,
          price_cents,
          status
        )
        SELECT ?, ?, ?, ?, ?, 'available'
        WHERE NOT EXISTS (
          SELECT 1 FROM seeker_sales WHERE seeker_id = ?
        )
        `,
        [
          s.id,
          s.category,
          cfg.city,
          cfg.state,
          cfg.base_price_cents,
          s.id
        ]
      );

      inserted++;

    } catch (_) {
      /* non-fatal */
    }
  }

  console.log("Phoenix AZ roofing inserted:", inserted);
})();
