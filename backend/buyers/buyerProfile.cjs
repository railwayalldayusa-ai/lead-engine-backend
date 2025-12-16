/**
 * buyerProfile.cjs
 * Loads and normalizes buyer data
 */

const db = require("../db/database.cjs");

module.exports.loadBuyer = function (id) {
    return new Promise((resolve) => {
        db.get(`SELECT * FROM buyers WHERE id=?`, [id], (err, row) => {
            if (!row) return resolve(null);

            resolve({
                id: row.id,
                category: row.category || "general",
                region: row.region || "USA",
                radius: row.radius || 999,
                min_urgency: row.min_urgency || 0,
                webhook_url: row.webhook_url,
                email: row.email
            });
        });
    });
};
