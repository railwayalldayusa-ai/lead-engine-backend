const Stripe = require("stripe");
const db = require("../db/database.cjs");

module.exports = async function autoTopup(buyer) {
  try {
    if (!buyer.auto_topup_enabled) return;
    if (!buyer.stripe_ready) return;

    if (buyer.balance_cents > buyer.auto_topup_threshold) return;

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    await stripe.paymentIntents.create({
      amount: buyer.auto_topup_amount,
      currency: "usd",
      customer: buyer.stripe_customer_id,
      payment_method: buyer.stripe_payment_method_id,
      confirm: true,
      automatic_payment_methods: {
        enabled: true,
        allow_redirects: "never"
      }
    });

    await db.run(
      "UPDATE buyers SET balance_cents = balance_cents + ? WHERE id = ?",
      [buyer.auto_topup_amount, buyer.id]
    );

  } catch (err) {
    await db.run(
      "UPDATE buyers SET last_topup_error = ? WHERE id = ?",
      [err.message, buyer.id]
    );
  }
};
