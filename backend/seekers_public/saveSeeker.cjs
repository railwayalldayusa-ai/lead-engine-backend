const db = require("../db/database.cjs");

module.exports = async function saveSeeker({ source, category, city, url, intent }) {
  if (!url || !category || !city) return;

  await db.run(
    `INSERT OR IGNORE INTO seeker_leads
     (source, category, city, url, intent_score)
     VALUES (?, ?, ?, ?, ?)`,
    [source, category, city, url, intent || 50]
  );
};
