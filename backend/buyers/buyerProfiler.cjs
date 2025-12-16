/**
 * buyerProfiler.cjs
 * Creates & updates a buyer profile based on their interactions.
 */

const db = require("../db/database.cjs");

module.exports.updateBuyerProfile = function (buyerId, newData = {}) {
    return new Promise((resolve, reject) => {
        const stmt = `
            INSERT INTO buyer_profile (buyer_id, categories, regions, responsiveness, notes)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(buyer_id)
            DO UPDATE SET
                categories = excluded.categories,
                regions = excluded.regions,
                responsiveness = excluded.responsiveness,
                notes = excluded.notes
        `;

        db.run(
            stmt,
            [
                buyerId,
                JSON.stringify(newData.categories || []),
                JSON.stringify(newData.regions || []),
                newData.responsiveness || 0,
                newData.notes || ""
            ],
            (err) => (err ? reject(err) : resolve(true))
        );
    });
};

module.exports.getBuyerProfile = function (buyerId) {
    return new Promise((resolve) => {
        db.get(
            `SELECT * FROM buyer_profile WHERE buyer_id=? LIMIT 1`,
            [buyerId],
            (err, row) => resolve(row || null)
        );
    });
};
