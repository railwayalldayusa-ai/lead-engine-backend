const stripe = require("./stripeClient.cjs");

async function run() {
  const tiers = [
    { name: "Starter Top-Up $100", amount: 10000 },
    { name: "Pro Top-Up $250", amount: 25000 },
    { name: "Enterprise Top-Up $500", amount: 50000 }
  ];

  for (const t of tiers) {
    const product = await stripe.products.create({
      name: t.name
    });

    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: t.amount,
      currency: "usd"
    });

    console.log("PRODUCT:", product.id);
    console.log("PRICE:", price.id);
    console.log("-----");
  }
}

run().catch(console.error);
