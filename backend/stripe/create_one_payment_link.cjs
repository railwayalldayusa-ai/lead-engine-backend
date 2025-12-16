const stripe = require("./stripeClient.cjs");

async function run() {
  const priceId = process.argv[2];
  if (!priceId) {
    console.error("Usage: node backend/stripe/create_one_payment_link.cjs price_xxx");
    process.exit(1);
  }

  const link = await stripe.paymentLinks.create({
    line_items: [{ price: priceId, quantity: 1 }]
  });

  console.log("? PAYMENT LINK:");
  console.log(link.url);
}

run().catch((e) => {
  console.error("? Failed:", e.message);
  process.exit(1);
});
