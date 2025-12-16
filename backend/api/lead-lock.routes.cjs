/**
 * backend/api/lead-lock.routes.cjs
 * -------------------------------------------------
 * Lead Locking API
 * Prevents double-selling of leads
 */

const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const router = express.Router();
const DB_PATH = path.join(__dirname, "..", "db", "leads.db");
const db = new sqlite3.Database(DB_PATH);

/**
 * POST /api/leads/:id/lock
 * Body:
 *  {
 *    "buyer_email": "buyer@example.com"
 *  }
 */
router.post("/:id/lock", (req, res) => {
    const leadId = Number(req.params.id);
    const buyerEmail = req.body.buyer_email;

    if (!buyerEmail || !buyerEmail.includes("@")) {
        return res.status(400).json({ error: "Valid buyer_email required" });
    }

    db.get(
        "SELECT locked FROM leads WHERE id = ?",
        [leadId],
        (err, row) => {
            if (err) {
                return res.status(500).json({ error: "Database error" });
            }

            if (!row) {
                return res.status(404).json({ error: "Lead not found" });
            }

            if (row.locked === 1) {
                return res.status(409).json({ error: "Lead already locked" });
            }

            db.run(
                `
                UPDATE leads
                SET
                    locked = 1,
                    locked_by = ?,
                    locked_at = datetime('now')
                WHERE id = ?
                `,
                [buyerEmail, leadId],
                function (err2) {
                    if (err2) {
                        return res.status(500).json({ error: "Failed to lock lead" });
                    }

                    res.json({
                        success: true,
                        lead_id: leadId,
                        locked_by: buyerEmail,
                        locked_at: new Date().toISOString()
                    });
                }
            );
        }
    );
});

module.exports = router;
