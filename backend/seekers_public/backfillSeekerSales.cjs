const db = require("../db/database.cjs");

function deriveState(city) {
  if (!city) return null;
  const parts = String(city).trim().split(/\s+/);
  const last = parts[parts.length - 1] || "";
  const st = last.toUpperCase();
  return st.length === 2 ? st : null;
}

(async () => {
  console.log("=== BACKFILL seeker_sales city/state/category from seeker_leads ===");

  const rows = await db.all(`
    SELECT id, seeker_id, city, state, category
    FROM seeker_sales
    WHERE city IS NULL OR state IS NULL OR category IS NULL
  `);

  console.log("Rows to backfill:", rows.length);

  for (const r of rows) {
    const leads = await db.all(
      `SELECT city, category
       FROM seeker_leads
       WHERE id = ?
       LIMIT 1`,
      [r.seeker_id]
    );

    if (!leads || !leads.length) continue;
    const lead = leads[0];

    const city = lead.city || r.city || null;
    const category = lead.category || r.category || null;
    const state = r.state || deriveState(city);

    await db.run(
      `UPDATE seeker_sales
       SET city = COALESCE(?, city),
           category = COALESCE(?, category),
           state = COALESCE(?, state)
       WHERE id = ?`,
      [city, category, state, r.id]
    );
  }

  console.log("backfill complete");
})();
