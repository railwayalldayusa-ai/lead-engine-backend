const db = require("../db/database.cjs");
const stripe = require("./client.cjs");

(async () => {
  console.log("=== CREATE STRIPE CUSTOMERS ===");
  await db.all("SELECT 1");

  const buyers = await db.all(
    "SELECT id, email FROM buyers WHERE stripe_customer_id IS NULL AND active=1"
  );

  if (!buyers.length) {
    console.log("No buyers missing Stripe customer");
    process.exit(0);
  }

  for (const b of buyers) {
    if (!b.email) {
      console.log("Skipping buyer", b.id, "- no email");
      continue;
    }

    console.log("Creating Stripe customer for buyer", b.id);

    const customer = await stripe.customers.create({
      email: b.email,
      metadata: { buyer_id: String(b.id) }
    });

    await db.run(
      "UPDATE buyers SET stripe_customer_id=? WHERE id=?",
      [customer.id, b.id]
    );

    console.log("Customer created:", customer.id);
  }

  console.log("=== STRIPE CUSTOMER CREATION COMPLETE ===");
  process.exit(0);
})();
