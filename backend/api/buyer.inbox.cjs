/**
 * backend/api/buyer.inbox.cjs
 * --------------------------------
 * Buyer inbox (canonical)
 * - Uses buyer_email consistently
 * - Shows matched + unlocked leads
 */

const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const router = express.Router();

const db = new sqlite3.Database(
  path.join(__dirname, "..", "db", "leads.db")
);

/**
 * GET /api/buyer/inbox
 * Query:
 *   buyer_email (required)
 */
router.get("/inbox", (req, res) => {
  const buyer_email = req.query.buyer_email;

  if (!buyer_email) {
    return res.status(400).json({ error: "buyer_email required" });
  }

  db.get(
    "SELECT id FROM buyers WHERE email = ?",
    [buyer_email],
    (err, buyer) => {
      if (err || !buyer) {
        return res.status(404).json({ error: "Buyer not found" });
      }

      db.all(
        `
        SELECT
          l.id,
          l.source,
          l.city,
          l.description,
          l.urgency,
          l.price_cents,
          l.currency,
          l.locked,
          bl.status,
          l.created_at
        FROM buyer_leads bl
        JOIN leads l ON l.id = bl.lead_id
        WHERE bl.buyer_id = ?
        ORDER BY l.urgency DESC, l.created_at DESC
        `,
        [buyer.id],
        (e, rows) => {
          if (e) {
            console.error("[BUYER INBOX]", e);
            return res.status(500).json({ error: "Database error" });
          }

          res.json({
            buyer_email,
            total: rows.length,
            leads: rows
          });
        }
      );
    }
  );
});

module.exports = router;
