const stripe = require("./stripeClient.cjs");

(async () => {
  try {
    // Create PaymentMethod using Stripe-approved test token
    const pm = await stripe.paymentMethods.create({
      type: "card",
      card: {
        token: "tok_visa"
      }
    });

    console.log("PAYMENT_METHOD_ID=" + pm.id);
  } catch (e) {
    console.error("Failed to create payment method:", e.message);
  }
})();
