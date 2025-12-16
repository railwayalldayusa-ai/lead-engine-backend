const db = require("../db/database.cjs");

module.exports = async function getSellableLeads(limit = 25) {
  return await db.all(
    `
    SELECT l.id, l.source, l.title, l.description, l.city, l.urgency, l.url
    FROM leads l
    WHERE NOT EXISTS (
      SELECT 1 FROM buyer_leads bl WHERE bl.lead_id = l.id
    )
    ORDER BY
      COALESCE(l.urgency, 0) DESC,
      l.id DESC
    LIMIT ?
    `,
    [limit]
  );
};
