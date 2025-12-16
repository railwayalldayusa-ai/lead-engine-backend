const STATES = require("./buyerStates.cjs");

module.exports = function evaluateBuyerState(buyer, maxPriceCents) {
  const buffer = Math.max(2 * maxPriceCents, 0);

  if (buyer.balance_cents <= 0) {
    return STATES.EXHAUSTED;
  }

  if (buyer.balance_cents < buffer) {
    return STATES.DEPLETING;
  }

  if (!buyer.stripe_customer_id || !buyer.stripe_payment_method_id) {
    return STATES.STRIPE_UNSET;
  }

  if (!buyer.stripe_ready) {
    return STATES.STRIPE_PENDING;
  }

  return STATES.FUNDED;
};
