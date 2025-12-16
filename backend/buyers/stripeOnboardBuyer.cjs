const db = require("../db/database.cjs");
const stripe = require("../stripe/stripeClient.cjs");

module.exports = async function stripeOnboardBuyer(buyerId) {
  const buyers = await db.all(
    "SELECT id, email FROM buyers WHERE id = ? AND active = 1",
    [buyerId]
  );

  if (!buyers.length) {
    throw new Error("Buyer not found or inactive");
  }

  const buyer = buyers[0];

  // HARD RESET any previous Stripe linkage in DB
  await db.run(
    `UPDATE buyers
     SET stripe_customer_id = NULL,
         stripe_payment_method_id = NULL
     WHERE id = ?`,
    [buyerId]
  );

  // Create a fresh Stripe TEST customer
  const customer = await stripe.customers.create({
    email: buyer.email,
    description: "ServiceProAI Buyer (test)"
  });

  // Attach Stripe-provided test payment method
  await stripe.paymentMethods.attach("pm_card_visa", {
    customer: customer.id
  });

  // Set default payment method
  await stripe.customers.update(customer.id, {
    invoice_settings: {
      default_payment_method: "pm_card_visa"
    }
  });

  // Persist clean Stripe IDs
  await db.run(
    `UPDATE buyers
     SET stripe_customer_id = ?,
         stripe_payment_method_id = ?
     WHERE id = ?`,
    [customer.id, "pm_card_visa", buyerId]
  );

  console.log("ONBOARDED_BUYER_ID=" + buyerId);
  console.log("STRIPE_CUSTOMER_ID=" + customer.id);
  console.log("PAYMENT_METHOD_ID=pm_card_visa");
};
