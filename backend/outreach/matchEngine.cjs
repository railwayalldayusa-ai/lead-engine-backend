/**
 * matchEngine.cjs
 * -----------------------------------------------------
 * Matches leads to buyers by:
 * - city match
 * - zip code closeness
 * - category match
 * - urgency weighting
 * - excludes previous outreach
 */

const db = require("../db/database.cjs");

function getPreviousContacts() {
    return new Promise((resolve, reject) => {
        db.all(`SELECT buyer_id, email FROM outreach_log`, [], (err, rows) => {
            if (err) return reject(err);
            resolve(rows || []);
        });
    });
}

module.exports.matchLeadToBuyers = async function (lead, buyers) {
    const prev = await getPreviousContacts();
    const contacted = new Set(prev.map(x => x.email));

    const scored = buyers
        .filter(b => !contacted.has(b.email))
        .map(b => {
            let score = 0;

            if (b.city && lead.city && b.city.toLowerCase() === lead.city.toLowerCase()) {
                score += 50;
            }
            if (b.zip === lead.zipcode) {
                score += 50;
            }
            if (b.category && lead.category && b.category === lead.category) {
                score += 30;
            }

            // urgency weighting
            score += (lead.urgency || 0);

            return { buyer: b, score };
        })
        .sort((a, b) => b.score - a.score);

    return scored.slice(0, 10); // top 10 buyers
};
