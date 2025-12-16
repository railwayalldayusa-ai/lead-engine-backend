const db = require("../db/db.cjs");
const distance = require("./zipDistance.cjs");

module.exports = function matchBuyerForLead(lead) {
    const buyers = db.query("SELECT * FROM buyers WHERE active = 1").all();

    let best = null;
    let bestDistance = 99999;

    for (const b of buyers) {
        const d = distance(lead.zipcode, b.zipcode);
        if (d <= b.radius && d < bestDistance) {
            best = b;
            bestDistance = d;
        }
    }

    return best;
};
