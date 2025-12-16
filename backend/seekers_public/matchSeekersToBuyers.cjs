const db = require("../db/database.cjs");
const cfg = require("../config/seekers.cjs");

async function matchSeekers() {
  console.log("=== MATCH SEEKERS → BUYERS ===");

  const seekers = await db.all(`
    SELECT id, category, city
    FROM seeker_leads
    WHERE matched = 0
  `);

  console.log("Seekers loaded:", seekers.length);

  for (const seeker of seekers) {
    const buyers = await db.all(`
      SELECT b.id, b.email, b.tier, bc.price_cents
      FROM buyers b
      JOIN buyer_categories bc ON bc.buyer_id = b.id
      WHERE b.active = 1
        AND bc.active = 1
        AND bc.category = ?
        AND b.city = ?
      ORDER BY
        CASE b.tier
          WHEN 'enterprise' THEN 1
          WHEN 'pro' THEN 2
          ELSE 3
        END,
        COALESCE(b.last_purchase_at, '1970-01-01')
      LIMIT ?
    `, [
      seeker.category,
      seeker.city,
      cfg.MAX_BUYERS_PER_SEEKER
    ]);

    let sold = 0;

    for (const buyer of buyers) {
      const price = buyer.price_cents || cfg.DEFAULT_PRICE_CENTS;

      await db.run(`
        INSERT INTO seeker_sales
          (seeker_id, buyer_id, price_cents, status, created_at)
        VALUES (?, ?, ?, 'pending', datetime('now'))
      `, [
        seeker.id,
        buyer.id,
        price
      ]);

      await db.run(`
        UPDATE buyers
        SET last_purchase_at = datetime('now')
        WHERE id = ?
      `, [buyer.id]);

      sold++;
    }

    if (sold >= cfg.MAX_BUYERS_PER_SEEKER) {
      await db.run(`
        UPDATE seeker_leads
        SET matched = 1
        WHERE id = ?
      `, [seeker.id]);
    }
  }

  console.log("=== MATCHING COMPLETE ===");
}

module.exports = matchSeekers;

if (require.main === module) {
  matchSeekers();
}
