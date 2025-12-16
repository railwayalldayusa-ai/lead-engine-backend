/**
 * insertLead.cjs
 * -------------------------------------------------
 * Single canonical entry point for inserting leads
 * Enforces created_at, type, pricing defaults
 */

const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const DB_PATH = path.join(__dirname, "leads.db");

module.exports = function insertLead(lead) {
    return new Promise((resolve, reject) => {
        const db = new sqlite3.Database(DB_PATH);

        const stmt = `
            INSERT INTO leads (
                source,
                city,
                category,
                description,
                urgency,
                url,
                type,
                locked,
                price_cents,
                currency,
                created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?, datetime('now'))
        `;

        const values = [
            lead.source || "unknown",
            lead.city || "",
            lead.category || "",
            lead.description || "",
            lead.urgency || 0,
            lead.url || "",
            lead.type || "seeker",
            lead.price_cents || 0,
            lead.currency || "usd"
        ];

        db.run(stmt, values, function (err) {
            if (err) {
                reject(err);
            } else {
                resolve(this.lastID);
            }
            db.close();
        });
    });
};
