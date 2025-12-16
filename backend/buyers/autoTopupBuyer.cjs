const db = require("../db/database.cjs");
const stripe = require("../stripe/stripeClient.cjs");

module.exports = async function autoTopupBuyer(buyerId) {
  const rows = await db.all(
    `SELECT *
     FROM buyers
     WHERE id = ?
       AND active = 1
       AND auto_topup_enabled = 1`,
    [buyerId]
  );

  if (!rows.length) return false;
  const b = rows[0];

  if (b.balance_cents >= b.auto_topup_threshold) return false;

  // TEST MODE: card-only, no redirects
  const intent = await stripe.paymentIntents.create({
    amount: b.auto_topup_amount,
    currency: "usd",
    description: "ServiceProAI auto top-up (test)",
    payment_method: "pm_card_visa",
    confirm: true,
    automatic_payment_methods: {
      enabled: true,
      allow_redirects: "never"
    }
  });

  if (intent.status !== "succeeded") {
    throw new Error("Stripe auto-topup failed");
  }

  await db.run(
    `UPDATE buyers
     SET balance_cents = balance_cents + ?
     WHERE id = ?`,
    [b.auto_topup_amount, buyerId]
  );

  return true;
};
