/**
 * saveLead.cjs
 * ---------------------------------------------------------
 * Saves normalized seeker leads to SQLite DB.
 */

const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const notifyBuyers = require("../notifications/notifyBuyers.cjs");

const dbPath = path.join(__dirname, "../db/leads.db");
const db = new sqlite3.Database(dbPath);

module.exports = function saveLead(lead) {
    return new Promise(resolve => {
        if (!lead) return resolve({ saved: false });

        // Dedupe by google_id OR url
        const unique = lead.google_id || lead.url;

        db.get(
            "SELECT id FROM leads WHERE google_id = ? OR url = ?",
            [lead.google_id || null, lead.url || null],
            (err, row) => {
                if (row) {
                    return resolve({ saved: false, reason: "duplicate" });
                }

                db.run(
                    `
                    INSERT INTO leads 
                    (google_id, business_name, phone, website, address, city, state, category, description, urgency, source, keyword, url)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    `,
                    [
                        lead.google_id || null,
                        lead.business_name || "",
                        lead.phone || "",
                        lead.website || "",
                        lead.address || "",
                        lead.city || "",
                        lead.state || "",
                        lead.category || "",
                        lead.description || "",
                        lead.urgency || 0,
                        lead.source || "",
                        lead.keyword || "",
                        lead.url || null
                    ],
                    err => {
                        if (err) {
                            console.log("❌ saveLead ERROR:", err.message);
                            return resolve({ saved: false });
                        }

                        // 🔥 Trigger buyer notifications
                        notifyBuyers(lead);

                        resolve({ saved: true });
                    }
                );
            }
        );
    });
};
