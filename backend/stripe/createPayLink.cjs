"use strict";

const stripe = require("./client.cjs");

module.exports = async function createPayLink({
  customerEmail,
  priceId,
  metadata
}) {
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    customer_email: customerEmail,
    line_items: [
      {
        price: priceId,
        quantity: 1
      }
    ],
    success_url: "https://yourdomain.com/success",
    cancel_url: "https://yourdomain.com/cancel",
    metadata
  });

  return session.url;
};
