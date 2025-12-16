/**
 * backend/api/stripe.webhook.cjs
 * -------------------------------------------------
 * Stripe Webhook
 * - Signature verification
 * - Idempotency
 * - Auto-unlock lead on payment success
 */

const express = require("express");
const Stripe = require("stripe");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const bodyParser = require("body-parser");

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const DB_PATH = path.join(__dirname, "..", "db", "leads.db");
const db = new sqlite3.Database(DB_PATH);

router.post(
  "/webhook",
  bodyParser.raw({ type: "application/json" }),
  (req, res) => {
    const sig = req.headers["stripe-signature"];

    let event;
    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      console.error("Webhook signature failed:", err.message);
      return res.status(400).send("Invalid signature");
    }

    const eventId = event.id;

    // IDEMPOTENCY CHECK
    db.get(
      "SELECT id FROM stripe_events WHERE id = ?",
      [eventId],
      (err, row) => {
        if (row) {
          return res.json({ received: true, duplicate: true });
        }

        db.run(
          "INSERT INTO stripe_events (id) VALUES (?)",
          [eventId],
          err2 => {
            if (err2) {
              console.error("Idempotency insert failed:", err2);
              return res.status(500).end();
            }

            // HANDLE SUCCESSFUL CHECKOUT
            if (event.type === "checkout.session.completed") {
              const session = event.data.object;
              const leadId = session.metadata?.lead_id;
              const buyerEmail = session.customer_email;

              if (leadId && buyerEmail) {
                db.run(
                  `
                  UPDATE leads
                  SET locked = 1,
                      locked_by = ?,
                      locked_at = datetime('now')
                  WHERE id = ?
                `,
                  [buyerEmail, leadId]
                );
              }
            }

            res.json({ received: true });
          }
        );
      }
    );
  }
);

module.exports = router;
