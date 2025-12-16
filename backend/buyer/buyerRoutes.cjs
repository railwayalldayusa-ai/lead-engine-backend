const express = require("express");
const router = express.Router();
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// OPEN DB
const dbPath = path.join(__dirname, "..", "db", "leads.db");
const db = new sqlite3.Database(dbPath);

// BUYER LOGIN (email-based — simple system)
router.post("/login", (req, res) => {
    const { email } = req.body;

    db.get("SELECT * FROM buyers WHERE email = ?", [email], (err, buyer) => {
        if (err) return res.status(500).json({ error: err.message });

        if (!buyer) {
            return res.status(404).json({ error: "Buyer not found" });
        }

        res.json({
            success: true,
            buyerId: buyer.id,
            business: buyer.business_name,
        });
    });
});

// GET BUYER'S LEADS
router.get("/leads/:buyerId", (req, res) => {
    const buyerId = req.params.buyerId;

    const sql = `
        SELECT l.*, d.status
        FROM deliveries d
        JOIN leads_raw l ON l.id = d.lead_id
        WHERE d.buyer_id = ?
        ORDER BY d.delivered_at DESC
    `;

    db.all(sql, [buyerId], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });

        res.json(rows);
    });
});

module.exports = router;
