"use strict";

require("dotenv").config();

const db = require("../db/database.cjs");
const sendEmail = require("../email/sendEmail.cjs");
const createPayLink = require("../stripe/createPayLink.cjs");

(async () => {
  console.log("PROCESSING HOT REPLIES");

  const hot = await db.all(`
    SELECT *
    FROM email_logs
    WHERE interest_level = 'hot'
      AND replied = 1
      AND pay_link_sent IS NULL
  `);

  for (const h of hot) {
    const payUrl = await createPayLink({
      customerEmail: h.recipient,
      priceId: process.env.STRIPE_PRICE_ID,
      metadata: {
        recipient: h.recipient
      }
    });

    await sendEmail({
      to: h.recipient,
      subject: "Secure access to exclusive roofing leads",
      html: `
        <p>Thanks for your interest.</p>
        <p>You can securely access exclusive roofing leads for your area below:</p>
        <p><a href="${payUrl}">Unlock Leads</a></p>
      `
    });

    await db.run(
      `
      UPDATE email_logs
      SET pay_link_sent = datetime('now')
      WHERE id = ?
      `,
      [h.id]
    );
  }

  console.log("HOT PAY LINKS SENT:", hot.length);
  process.exit(0);
})();
