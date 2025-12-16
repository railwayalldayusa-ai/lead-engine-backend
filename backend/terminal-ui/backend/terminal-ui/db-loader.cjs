const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const DB_PATH = path.join(__dirname, "../db/leads.db");

module.exports.loadLeads = function loadLeads() {
    return new Promise((resolve, reject) => {
        const db = new sqlite3.Database(DB_PATH, sqlite3.OPEN_READONLY, err => {
            if (err) return reject(err);
        });

        db.all(
            `
            SELECT
                id,
                type,
                source,
                city,
                category,
                description,
                urgency,
                url
            FROM leads
            ORDER BY urgency DESC
            `,
            [],
            (err, rows) => {
                db.close();
                if (err) return reject(err);
                resolve(rows);
            }
        );
    });
};
