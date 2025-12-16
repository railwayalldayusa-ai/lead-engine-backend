"use strict";

/**
 * TEST: Subscription Checkout
 * Creates a subscription Checkout Session
 */

const createSubscriptionCheckout = require("./createSubscriptionCheckout.cjs");

(async () => {
  try {
    const session = await createSubscriptionCheckout({
      successUrl: "http://localhost:3000/subscription-success",
      cancelUrl: "http://localhost:3000/subscription-cancel"
    });

    console.log("SUBSCRIPTION CHECKOUT CREATED");
    console.log("SESSION ID:", session.id);
    console.log("URL:", session.url);
  } catch (err) {
    console.error("SUBSCRIPTION CHECKOUT FAILED:", err.message);
    process.exit(1);
  }
})();

