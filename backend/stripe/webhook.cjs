"use strict";

require("dotenv").config();

const stripe = require("./client.cjs");
const db = require("../db/database.cjs");
const sendLeadDelivery = require("../email/sendLeadDelivery.cjs");

module.exports = async function stripeWebhook(req, res) {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.rawBody,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("WEBHOOK SIGNATURE ERROR:", err.message);
    return res.status(400).send("Invalid signature");
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;

    const leadId = session.metadata?.lead_id;
    const buyerEmail = session.metadata?.buyer_email;

    if (!leadId || !buyerEmail) {
      console.error("Missing metadata on session", session.id);
      return res.json({ received: true });
    }

    await db.run(
      `
      UPDATE leads
      SET purchased = 1,
          purchased_by = ?,
          purchased_at = datetime('now')
      WHERE id = ?
      `,
      [buyerEmail, leadId]
    );

    await sendLeadDelivery(leadId, buyerEmail);
  }

  res.json({ received: true });
};
