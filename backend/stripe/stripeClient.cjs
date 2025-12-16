const Stripe = require("stripe");

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY missing");
}

module.exports = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-04-10"
});
