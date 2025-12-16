const Stripe = require("stripe");
const { STRIPE_ENABLED } = require("../config/stripeKillSwitch.cjs");

module.exports = function getStripe() {
  if (!STRIPE_ENABLED) return null;
  if (!process.env.STRIPE_SECRET_KEY) return null;
  return new Stripe(process.env.STRIPE_SECRET_KEY);
};
