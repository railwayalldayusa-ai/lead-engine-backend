/**
 * backend/api/leads.routes.cjs
 * -------------------------------------------------
 * Canonical Leads API
 * - Pagination
 * - Filtering
 * - Locked-state enforcement
 * - Commercial-safe output
 */

const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const router = express.Router();

const DB_PATH = path.join(__dirname, "..", "db", "leads.db");
const db = new sqlite3.Database(DB_PATH);

/**
 * GET /api/leads
 * Query params:
 *  - page
 *  - limit
 *  - city
 *  - source
 *  - minUrgency
 *  - locked
 */
router.get("/", (req, res) => {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 25);
    const offset = (page - 1) * limit;

    const city = req.query.city;
    const source = req.query.source;
    const minUrgency = Number(req.query.minUrgency || 0);
    const locked = Number(req.query.locked || 0);

    let where = "WHERE urgency >= ? AND locked = ?";
    const params = [minUrgency, locked];

    if (city) {
        where += " AND city = ?";
        params.push(city);
    }

    if (source) {
        where += " AND source = ?";
        params.push(source);
    }

    const sql = `
        SELECT
            id,
            source,
            city,
            category,
            type,
            description,
            urgency,
            url,
            locked,
            price_cents,
            currency,
            created_at
        FROM leads
        ${where}
        ORDER BY urgency DESC, created_at DESC
        LIMIT ?
        OFFSET ?
    `;

    db.all(sql, [...params, limit, offset], (err, rows) => {
        if (err) {
            console.error("Leads query failed:", err);
            return res.status(500).json({ error: "Database error" });
        }

        db.get(
            `SELECT COUNT(*) as total FROM leads ${where}`,
            params,
            (err2, countRow) => {
                if (err2) {
                    console.error("Count query failed:", err2);
                    return res.status(500).json({ error: "Database error" });
                }

                res.json({
                    page,
                    limit,
                    total: countRow.total,
                    leads: rows
                });
            }
        );
    });
});

module.exports = router;
