/**
 * saveLead.cjs
 * ---------------------------------------------------------
 * Inserts a normalized lead into SQLite safely.
 */

const db = require("./connect.cjs");

module.exports = function saveLead(lead) {
    return new Promise((resolve, reject) => {
        db.run(
            `
            INSERT INTO leads (
                google_id,
                business_name,
                phone,
                website,
                address,
                city,
                category,
                description,
                urgency,
                source,
                raw_json
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `,
            [
                lead.google_id,
                lead.business_name,
                lead.phone,
                lead.website,
                lead.address,
                lead.city,
                lead.category,
                lead.description,
                lead.urgency,
                lead.source,
                JSON.stringify(lead)
            ],
            function (err) {
                if (err) return reject(err);
                resolve({ id: this.lastID });
            }
        );
    });
};
