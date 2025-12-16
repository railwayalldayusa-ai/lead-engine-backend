/**
 * backend/api/checkout.routes.cjs
 * --------------------------------
 * Single-lead Stripe checkout
 * SAFE: no env crash at startup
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
 * POST /api/checkout/create-session
 */
router.post("/create-session", async (req, res) => {
  try {
    const { lead_id, buyer_email } = req.body;

    if (!buyer_email || !lead_id) {
      return res.status(400).json({ error: "lead_id and buyer_email required" });
    }

    if (!process.env.STRIPE_SECRET_KEY) {
      return res.status(500).json({
        error: "Stripe not configured (missing STRIPE_SECRET_KEY)"
      });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    db.get(
      "SELECT * FROM leads WHERE id = ? AND locked = 0",
      [lead_id],
      async (err, lead) => {
        if (err || !lead) {
          return res.status(404).json({ error: "Lead not available" });
        }

        const session = await stripe.checkout.sessions.create({
          mode: "payment",
          customer_email: buyer_email,
          line_items: [
            {
              price_data: {
                currency: lead.currency || "usd",
                unit_amount: lead.price_cents || 2500,
                product_data: {
                  name: "Exclusive Roofing Lead"
                }
              },
              quantity: 1
            }
          ],
          metadata: {
            lead_id: String(lead.id),
            buyer_email
          },
          success_url: "http://localhost:3000/success",
          cancel_url: "http://localhost:3000/cancel"
        });

        res.json({ checkout_url: session.url });
      }
    );
  } catch (e) {
    console.error("[CHECKOUT ERROR]", e);
    res.status(500).json({ error: "Stripe failure" });
  }
});

module.exports = router;
