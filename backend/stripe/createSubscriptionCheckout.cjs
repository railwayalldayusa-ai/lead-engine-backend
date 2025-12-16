"use strict";

/**
 * Creates a Stripe Subscription Checkout Session
 * - Uses existing or new customer
 * - Saves payment method automatically
 * - No manual billing logic
 */

const stripe = require("./client.cjs");

module.exports = async function createSubscriptionCheckout({
  customerId = null,
  successUrl,
  cancelUrl
}) {
  if (!process.env.STRIPE_SUBSCRIPTION_PRICE_ID) {
    throw new Error("STRIPE_SUBSCRIPTION_PRICE_ID is not set");
  }

  if (!successUrl || !cancelUrl) {
    throw new Error("successUrl and cancelUrl are required");
  }

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",

    customer: customerId || undefined,
    customer_creation: customerId ? undefined : "always",

    payment_method_collection: "always",

    line_items: [
      {
        price: process.env.STRIPE_SUBSCRIPTION_PRICE_ID,
        quantity: 1
      }
    ],

    success_url: successUrl,
    cancel_url: cancelUrl
  });

  return session;
};

