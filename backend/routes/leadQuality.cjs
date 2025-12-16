const express = require("express");
const router = express.Router();
const db = require("../db/db.cjs");

router.get("/lead-quality", (req, res) => {
    const results = db.query(`
        SELECT 
            raw.id AS id,
            raw.city,
            raw.title,
            scored.score,
            scored.intent,
            scored.sellable
        FROM leads_raw raw
        JOIN leads_scored scored ON raw.id = scored.raw_id
        ORDER BY scored.score DESC
    `).all();

    res.json({ leads: results });
});

module.exports = router;
