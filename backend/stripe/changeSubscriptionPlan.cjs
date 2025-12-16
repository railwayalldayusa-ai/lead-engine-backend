"use strict";

/**
 * Change a subscription price with proration
 * - Stripe calculates credits/charges
 * - No manual math
 */

const stripe = require("./client.cjs");

module.exports = async function changeSubscriptionPlan({
  subscriptionId,
  newPriceId,
  prorationBehavior = "create_prorations" // or "none"
}) {
  if (!subscriptionId || !newPriceId) {
    throw new Error("subscriptionId and newPriceId are required");
  }

  const subscription = await stripe.subscriptions.retrieve(subscriptionId);

  const updated = await stripe.subscriptions.update(subscriptionId, {
    items: [
      {
        id: subscription.items.data[0].id,
        price: newPriceId
      }
    ],
    proration_behavior: prorationBehavior
  });

  return updated;
};
