const db = require("../db/database.cjs");
const priceSeeker = require("./priceSeeker.cjs");

function deriveState(city) {
  if (!city) return null;
  const parts = String(city).trim().split(/\s+/);
  const last = parts[parts.length - 1] || "";
  const st = last.toUpperCase();
  return st.length === 2 ? st : null;
}

(async () => {
  console.log("=== AUTO-PRICING SEEKERS ===");

  const seekers = await db.all(`
    SELECT id, category, city
    FROM seeker_leads
    WHERE matched = 0
  `);

  console.log("Seekers to price:", seekers.length);

  let priced = 0;
  let skipped = 0;

  for (const s of seekers) {
    const category = s.category || null;
    const city = s.city || null;
    const state = deriveState(city);
    const { price_cents } = priceSeeker({ category, city });

    try {
      await db.run(
        `
        INSERT OR IGNORE INTO seeker_sales
        (
          seeker_id,
          buyer_id,
          price_cents,
          status,
          created_at,
          category,
          city,
          state
        )
        VALUES
        (
          ?,          -- seeker_id
          0,          -- buyer_id (0 = unsold inventory)
          ?,          -- price_cents
          'available',
          datetime('now'),
          ?,          -- category
          ?,          -- city
          ?           -- state
        )
        `,
        [
          s.id,
          price_cents,
          category,
          city,
          state
        ]
      );

      // Mark seeker as matched only if sale row exists
      const exists = await db.all(
        `SELECT 1 FROM seeker_sales WHERE seeker_id = ? LIMIT 1`,
        [s.id]
      );

      if (exists.length) {
        await db.run(`UPDATE seeker_leads SET matched = 1 WHERE id = ?`, [s.id]);
        priced++;
      } else {
        skipped++;
      }
    } catch (e) {
      console.log("Insert error seeker_id =", s.id, e.message);
      skipped++;
    }
  }

  console.log("=== PRICING COMPLETE ===");
  console.log("priced:", priced, "skipped:", skipped);
})();
