const { Resend } = require("resend");
const db = require("../db/database.cjs");

module.exports = async function sendBuyerBatch(buyer, leads) {
  const resend = new Resend(process.env.RESEND_API_KEY);

  const html =
    `<h3>${leads.length} New Roofing Leads</h3>` +
    leads.map(l =>
      `<p><strong>${l.city}</strong> — ${l.title}<br>${l.description}<br><a href="${l.url}">${l.url}</a></p>`
    ).join("");

  const result = await resend.emails.send({
    from: process.env.RESEND_FROM,
    to: buyer.email,
    subject: `New Roofing Leads (${leads.length})`,
    html
  });

  await db.run(
    `
    INSERT INTO outreach_log (buyer_id, sent_at)
    VALUES (?, datetime('now'))
    `,
    [buyer.id]
  );

  return result;
};
