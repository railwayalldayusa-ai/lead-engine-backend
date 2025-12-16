const db = require("../db/database.cjs");

module.exports = async function saveSeeker(seeker) {
  await db.run(`
    INSERT INTO seeker_leads (
      source,
      platform,
      category,
      city,
      content,
      url,
      created_at
    ) VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
  `, [
    seeker.source,
    seeker.platform,
    seeker.category,
    seeker.city,
    seeker.content,
    seeker.url
  ]);
};
