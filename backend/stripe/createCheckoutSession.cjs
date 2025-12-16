"use strict";

/**
 * Stripe Checkout Session creator
 * - Forces REAL customer (cus_*)
 * - Saves card for future off-session use
 * - NO manual payment method attach
 */

const stripe = require("./client.cjs");

module.exports = async function createCheckoutSession({
  successUrl,
  cancelUrl,
  quantity = 1
}) {
  if (!process.env.STRIPE_PRICE_ID) {
    throw new Error("STRIPE_PRICE_ID is not set");
  }

  if (!successUrl || !cancelUrl) {
    throw new Error("successUrl and cancelUrl are required");
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",

    // FORCE real reusable customer (NOT gcus_)
    customer_creation: "always",

    // SAVE CARD FOR FUTURE OFF-SESSION CHARGES
    payment_intent_data: {
      setup_future_usage: "off_session"
    },

    line_items: [
      {
        price: process.env.STRIPE_PRICE_ID,
        quantity
      }
    ],

    success_url: successUrl,
    cancel_url: cancelUrl
  });

  return session;
};
