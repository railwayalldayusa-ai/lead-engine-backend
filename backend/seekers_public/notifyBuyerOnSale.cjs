const db = require("../db/database.cjs");
const sendBuyerLeadEmail = require("../email/sendBuyerLeadEmail.cjs");

module.exports = async function notifyBuyerOnSale(seekerSaleId) {
  const rows = await db.all(
    `
    SELECT
      ss.id,
      b.email AS buyer_email,
      sl.category,
      sl.city,
      sl.url
    FROM seeker_sales ss
    JOIN buyers b ON b.id = ss.buyer_id
    JOIN seeker_leads sl ON sl.id = ss.seeker_id
    WHERE ss.id = ?
      AND ss.status = 'sold'
    LIMIT 1
    `,
    [seekerSaleId]
  );

  if (!rows.length) return;

  const r = rows[0];

  await sendBuyerLeadEmail(r.buyer_email, {
    category: r.category,
    city: r.city,
    url: r.url
  });
};
