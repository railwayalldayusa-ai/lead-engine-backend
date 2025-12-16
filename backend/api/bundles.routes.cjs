/**
 * backend/api/bundles.routes.cjs
 * --------------------------------
 * Bulk lead checkout (bundle sales)
 * SAFE: no Stripe init at startup
 */

const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const Stripe = require("stripe");

const router = express.Router();

const db = new sqlite3.Database(
  path.join(__dirname, "..", "db", "leads.db")
);

/**
 * POST /api/bundles/checkout
 */
router.post("/checkout", (req, res) => {
  const { buyer_email, limit = 25 } = req.body;

  if (!buyer_email) {
    return res.status(400).json({ error: "buyer_email required" });
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return res.status(500).json({
      error: "Stripe not configured (missing STRIPE_SECRET_KEY)"
    });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

  db.all(
    "SELECT id FROM leads WHERE locked = 0 LIMIT ?",
    [limit],
    async (err, rows) => {
      if (err || !rows.length) {
        return res.status(400).json({ error: "No leads available" });
      }

      const leadIds = rows.map(r => r.id);
      const unitPrice = 2000; // $20 per lead
      const total = unitPrice * leadIds.length;

      try {
        const session = await stripe.checkout.sessions.create({
          mode: "payment",
          customer_email: buyer_email,
          line_items: [
            {
              price_data: {
                currency: "usd",
                product_data: {
                  name: `Roofing Leads Bundle (${leadIds.length})`
                },
                unit_amount: total
              },
              quantity: 1
            }
          ],
          metadata: {
            buyer_email,
            lead_ids: leadIds.join(",")
          },
          success_url: "http://localhost:3000/success",
          cancel_url: "http://localhost:3000/cancel"
        });

        res.json({ checkout_url: session.url });
      } catch (e) {
        console.error("[BUNDLE CHECKOUT ERROR]", e);
        res.status(500).json({ error: "Stripe error" });
      }
    }
  );
});

module.exports = router;
