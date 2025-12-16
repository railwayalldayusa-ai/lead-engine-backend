/**
 * buyerScore.cjs
 * Computes numeric buyer score based on:
 * - Responsiveness history
 * - Categories they actually buy
 * - Regions they buy from
 * - Outreach behavior
 */

const db = require("../db/database.cjs");

module.exports.computeBuyerScore = function (buyerId) {
    return new Promise((resolve) => {
        db.get(
            `
            SELECT 
                buyers.email,
                COALESCE(buyer_profile.responsiveness, 0) AS responsiveness,
                (SELECT COUNT(*) FROM outreach_log WHERE buyer_id = buyers.id) AS outreach_count
            FROM buyers
            LEFT JOIN buyer_profile ON buyers.id = buyer_profile.buyer_id
            WHERE buyers.id = ?
            `,
            [buyerId],
            (err, row) => {
                if (!row) return resolve(0);

                const responsivenessScore = row.responsiveness * 2;
                const outreachScore = Math.max(0, 10 - row.outreach_count);

                const final = responsivenessScore + outreachScore;
                resolve(final);
            }
        );
    });
};
