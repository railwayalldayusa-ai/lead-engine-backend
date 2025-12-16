const db = require("../db/database.cjs");

console.log("=== BACKFILL INTENT SCORE ===");

(async () => {
  const rows = await db.all(`
    SELECT ss.id, sl.source
    FROM seeker_sales ss
    JOIN seeker_leads sl ON sl.id = ss.seeker_id
    WHERE ss.intent_score IS NULL OR ss.intent_score = 50
  `);

  let updated = 0;

  for (const r of rows) {
    let score = 50;

    if (r.source.includes("wanted")) score = 85;
    else if (r.source.includes("reddit")) score = 70;
    else if (r.source.includes("craigslist")) score = 65;

    await db.run(
      "UPDATE seeker_sales SET intent_score = ? WHERE id = ?",
      [score, r.id]
    );

    updated++;
  }

  console.log("Intent scored:", updated);
})();
