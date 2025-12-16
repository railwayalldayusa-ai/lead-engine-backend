"use strict";

/**
 * TEST CHECKOUT RUNNER
 * Creates a Checkout Session in TEST mode
 * Must produce cus_XXXX (NOT gcus_)
 */

const createCheckoutSession = require("./createCheckoutSession.cjs");

(async () => {
  try {
    const session = await createCheckoutSession({
      successUrl: "http://localhost:3000/success",
      cancelUrl: "http://localhost:3000/cancel",
      quantity: 1
    });

    console.log("CHECKOUT SESSION CREATED:");
    console.log("ID:", session.id);
    console.log("URL:", session.url);
  } catch (err) {
    console.error("CHECKOUT FAILED:", err.message);
    process.exit(1);
  }
})();
