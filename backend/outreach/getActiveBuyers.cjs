const db = require("../db/database.cjs");
const resolvePrice = require("../pricing/resolvePrice.cjs");

module.exports = async function(category, city) {
  const rows = await db.all(`
    SELECT b.*, bc.price_per_lead AS base_price, bc.max_daily
    FROM buyers b
    JOIN buyer_categories bc ON bc.buyer_id = b.id
    WHERE b.active = 1
      AND bc.active = 1
      AND bc.category = ?
      AND b.city = ?
      AND (
        SELECT COUNT(*)
        FROM outreach_log ol
        WHERE ol.buyer_id = b.id
          AND date(ol.sent_at) = date('now')
          AND ol.status = 'sent'
      ) < bc.max_daily
      AND (
        b.last_sent_at IS NULL
        OR datetime(b.last_sent_at) < datetime('now','-24 hours')
      )
  `, [category, city]);

  return rows.map(b => ({
    ...b,
    price_per_lead: resolvePrice(b.base_price, city)
  })).sort((a,b) => b.price_per_lead - a.price_per_lead);
};
