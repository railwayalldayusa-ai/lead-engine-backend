"use strict";

require("dotenv").config();

const stripe = require("./client.cjs");

const leadId = process.argv[2];
const buyerEmail = process.argv[3];

if (!leadId || !buyerEmail) {
  console.error("Usage: node createLeadCheckout.cjs <lead_id> <buyer_email>");
  process.exit(1);
}

(async () => {
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: [
      {
        price: process.env.STRIPE_PRICE_ID,
        quantity: 1
      }
    ],
    metadata: {
      lead_id: leadId,
      buyer_email: buyerEmail
    },
    customer_email: buyerEmail,
    success_url: "https://example.com/success",
    cancel_url: "https://example.com/cancel"
  });

  console.log("CHECKOUT URL:");
  console.log(session.url);
})();
