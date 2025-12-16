const stripe = require("./stripe-client.cjs");

module.exports = async function ({ priceCents }) {
  if (!stripe) {
    return { url: "FAKE_CHECKOUT_OK" };
  }

  return stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: process.env.BUYER_EMAIL || "buyer@test.com",
    line_items: [{
      price_data: {
        currency: "usd",
        product_data: { name: "Lead Purchase" },
        unit_amount: priceCents || 9900
      },
      quantity: 1
    }],
    success_url: "http://localhost/success",
    cancel_url: "http://localhost/cancel"
  });
};
