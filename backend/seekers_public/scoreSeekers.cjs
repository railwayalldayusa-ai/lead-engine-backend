const db = require("../db/database.cjs");
const rules = require("./intentRules.cjs");

console.log("=== SCORING SEEKER INTENT ===");

(async () => {
  const seekers = await db.all(
    "SELECT id, url FROM seeker_leads WHERE intent_score = 0"
  );

  console.log("Seekers to score:", seekers.length);

  for (const s of seekers) {
    let score = 0;
    const text = s.url || "";

    for (const r of rules) {
      if (r.pattern.test(text)) {
        score += r.score;
      }
    }

    if (score < 0) score = 0;
    if (score > 100) score = 100;

    await db.run(
      "UPDATE seeker_leads SET intent_score = ? WHERE id = ?",
      [score, s.id]
    );
  }

  console.log("=== INTENT SCORING COMPLETE ===");
})();
