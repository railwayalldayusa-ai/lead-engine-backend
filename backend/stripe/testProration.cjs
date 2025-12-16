"use strict";

/**
 * TEST PRORATION
 * Changes subscription price mid-cycle
 */

const changeSubscriptionPlan = require("./changeSubscriptionPlan.cjs");

(async () => {
  try {
    const updated = await changeSubscriptionPlan({
      subscriptionId: process.env.TEST_SUBSCRIPTION_ID,
      newPriceId: process.env.TEST_NEW_PRICE_ID,
      prorationBehavior: "create_prorations"
    });

    console.log("SUBSCRIPTION UPDATED");
    console.log("ID:", updated.id);
    console.log("STATUS:", updated.status);
  } catch (err) {
    console.error("PRORATION FAILED:", err.message);
    process.exit(1);
  }
})();
