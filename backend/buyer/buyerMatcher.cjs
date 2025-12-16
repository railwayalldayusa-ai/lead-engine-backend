const db = require("../db/db.cjs");

// simple distance function placeholder
function distance(zip1, zip2) {
    return Math.abs(parseInt(zip1) - parseInt(zip2)) / 10;
}

module.exports = function matchBuyers(lead) {
    const buyers = db.query("SELECT * FROM buyers WHERE active = 1").all();

    const matches = buyers.filter(b => {
        const d = distance(lead.zipcode, b.zipcode);
        return d <= b.radius;
    });

    return matches;
};
