const db = require("../db/database.cjs");

/**
 * Returns true if buyer can be emailed:
 * - has not replied
 * - is not locked within 48h
 */
module.exports = async function canEmailBuyer(buyerId) {
  const rows = await db.all(
    `
    SELECT
      buyer_replied,
      last_sent_at
    FROM outreach_log
    WHERE buyer_id = ?
    ORDER BY last_sent_at DESC
    LIMIT 1
    `,
    [buyerId]
  );

  if (!rows || rows.length === 0) {
    return true;
  }

  const row = rows[0];

  if (row.buyer_replied === 1) {
    return false;
  }

  if (!row.last_sent_at) {
    return true;
  }

  const lastSent = new Date(row.last_sent_at).getTime();
  const hours48 = 48 * 60 * 60 * 1000;

  return Date.now() - lastSent > hours48;
};
