/**
 * SAVE LEAD
 * ----------------------------------------------------
 * Saves a cleaned, enriched, scored lead into SQLite.
 */

const db = require("../../db/sqlite.cjs");

module.exports = async function saveLead(lead) {
    if (!lead) return null;

    const sql = `
        INSERT INTO leads 
        (source, city, zipcode, title, description, url, emails, phones, urgency, quality_score, scraped_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const params = [
        lead.source,
        lead.city,
        lead.zipcode,
        lead.title,
        lead.description,
        lead.url,
        JSON.stringify(lead.emails || []),
        JSON.stringify(lead.phones || []),
        lead.urgency,
        lead.quality_score,
        lead.scraped_at
    ];

    try {
        const stmt = await db.run(sql, params);
        return stmt.lastID;
    } catch (err) {
        console.log("DB save error:", err.message);
        return null;
    }
};
