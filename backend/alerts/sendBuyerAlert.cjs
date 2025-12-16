const db = require("../db/database.cjs");
const sendEmail = require("../email/sendEmail.cjs");

module.exports = async function sendBuyerAlert({ buyer_id, category, city, price_cents }) {
  const buyer = await db.all(
    "SELECT email FROM buyers WHERE id = ? AND active = 1",
    [buyer_id]
  );

  if (!buyer || !buyer[0] || !buyer[0].email) return;

  const subject = `High-intent ${category} lead in ${city}`;
  const text = `
A high-intent ${category} lead is now available in ${city}.

Price: $${(price_cents / 100).toFixed(2)}

Log in to your dashboard to secure it.
`;

  await sendEmail({
    to: buyer[0].email,
    subject,
    text
  });
};
