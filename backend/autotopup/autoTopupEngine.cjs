const db = require("../db/database.cjs");
const stripe = require("../stripe/client.cjs");

const BUYER_ID = 14;
const LOW_WATERMARK = 50000;   // $500
const TOPUP_AMOUNT  = 200000;  // $2,000

(async () => {
  console.log("=== AUTO TOP-UP ENGINE ===");
  await db.all("SELECT 1");

  const rows = await db.all(
    "SELECT id, balance_cents, stripe_customer_id, stripe_payment_method_id, active FROM buyers WHERE id=?",
    [BUYER_ID]
  );

  if (!rows.length) {
    console.log("Buyer not found");
    process.exit(0);
  }

  const b = rows[0];

  if (!b.active) {
    console.log("Buyer inactive — abort");
    process.exit(0);
  }

  if (!b.stripe_customer_id || !b.stripe_payment_method_id) {
    console.log("Stripe not attached — abort");
    process.exit(0);
  }

  console.log("Balance:", b.balance_cents);

  if (b.balance_cents >= LOW_WATERMARK) {
    console.log("Balance healthy — no top-up");
    process.exit(0);
  }

  console.log("Charging Stripe…");

  const pi = await stripe.paymentIntents.create({
    amount: TOPUP_AMOUNT,
    currency: "usd",
    customer: b.stripe_customer_id,
    payment_method: b.stripe_payment_method_id,
    confirm: true,
    off_session: true,
    automatic_payment_methods: {
      enabled: true,
      allow_redirects: "never"
    }
  });

  await db.run(
    "UPDATE buyers SET balance_cents = balance_cents + ?, last_state='funded' WHERE id=?",
    [TOPUP_AMOUNT, BUYER_ID]
  );

  console.log("TOP-UP SUCCESS:", pi.id);
  process.exit(0);
})();
