const db = require("./database.cjs");
const resolvePrice = require("../pricing/resolvePrice.cjs");

async function run() {
  const rows = await db.all(`
    SELECT b.email, b.city, bc.category, bc.price_per_lead base_price
    FROM buyers b
    JOIN buyer_categories bc ON bc.buyer_id = b.id
    LIMIT 10
  `);

  const out = rows.map(r => ({
    email: r.email,
    city: r.city,
    category: r.category,
    base: r.base_price,
    final: resolvePrice(r.base_price, r.city)
  }));

  console.table(out);
}

run().catch(console.error);
