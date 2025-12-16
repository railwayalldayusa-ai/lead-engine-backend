const db = require("../db/database.cjs");

(async () => {
  const [id, categories, cities, maxPrice] = process.argv.slice(2);

  if (!id) {
    console.error("Usage: buyerId categories cities maxPriceCents");
    process.exit(1);
  }

  await db.run(
    `
    UPDATE buyers
    SET
      preferred_categories = ?,
      preferred_cities = ?,
      max_price_cents = ?
    WHERE id = ?
    `,
    [categories || null, cities || null, maxPrice || null, id]
  );

  console.log("Buyer preferences updated");
})();
