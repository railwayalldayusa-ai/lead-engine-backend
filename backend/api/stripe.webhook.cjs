const express = require("express");
const Stripe = require("stripe");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const sendLeadsEmail = require("../email/send-leads.cjs");

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const db = new sqlite3.Database(path.join(__dirname, "..", "db", "leads.db"));

router.post("/webhook", (req, res) => {
  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      req.headers["stripe-signature"],
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (e) {
    return res.status(400).send("bad signature");
  }

  if (event.type !== "checkout.session.completed") {
    return res.json({ ok: true });
  }

  const s = event.data.object;
  const buyerEmail = s.customer_email;
  const leadIds = (s.metadata.lead_ids || "")
    .split(",")
    .map(Number)
    .filter(Boolean);

  if (!buyerEmail || !leadIds.length) {
    return res.json({ ok: true });
  }

  db.serialize(() => {
    db.run("BEGIN IMMEDIATE");

    db.get(
      "SELECT id FROM buyers WHERE email=?",
      [buyerEmail],
      (err, buyer) => {
        if (err || !buyer) {
          db.run("ROLLBACK");
          console.log("[WEBHOOK] buyer not found:", buyerEmail);
          return res.json({ ok: true });
        }

        const q = leadIds.map(() => "?").join(",");

        db.run(
          `UPDATE leads SET locked=1, buyer_id=?, locked_at=CURRENT_TIMESTAMP
           WHERE id IN (${q})`,
          [buyer.id, ...leadIds]
        );

        const stmt = db.prepare(
          "INSERT OR IGNORE INTO buyer_leads (buyer_id, lead_id, status) VALUES (?, ?, 'paid')"
        );

        leadIds.forEach(id => stmt.run(buyer.id, id));
        stmt.finalize();

        db.run("COMMIT", async () => {
          try {
            await sendLeadsEmail(buyerEmail, leadIds);
          } catch (e) {
            console.error("Email failed", e.message);
          }
          res.json({ ok: true });
        });
      }
    );
  });
});

module.exports = router;
