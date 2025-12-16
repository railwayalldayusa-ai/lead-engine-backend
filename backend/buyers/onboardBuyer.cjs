const db = require("../db/database.cjs");
const Stripe = require("stripe");

(async () => {
  const buyerId = process.argv[2];
  if (!buyerId) {
    console.error("Buyer ID required");
    process.exit(1);
  }

  const stripeKey = process.env.STRIPE_SECRET_KEY;
  const stripe = stripeKey ? new Stripe(stripeKey) : null;

  const buyer = await db.get("SELECT * FROM buyers WHERE id = ?", [buyerId]);
  if (!buyer) {
    console.error("Buyer not found");
    process.exit(1);
  }

  try {
    if (!stripe) throw new Error("Stripe not configured");

    let customerId = buyer.stripe_customer_id;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: buyer.email
      });
      customerId = customer.id;
      await db.run(
        "UPDATE buyers SET stripe_customer_id = ? WHERE id = ?",
        [customerId, buyerId]
      );
    }

    if (!buyer.stripe_payment_method_id) {
      throw new Error("No payment method attached");
    }

    await stripe.paymentMethods.retrieve(buyer.stripe_payment_method_id);

    await db.run(
      "UPDATE buyers SET stripe_ready = 1 WHERE id = ?",
      [buyerId]
    );

    console.log("ONBOARDING_SUCCESS");

  } catch (err) {
    await db.run(
      "UPDATE buyers SET stripe_ready = 0 WHERE id = ?",
      [buyerId]
    );
    console.warn("ONBOARDING_NON_FATAL:", err.message);
  }
})();
