const Database = require("better-sqlite3");
const db = new Database("backend/db/leads.db");

module.exports = function matchBuyers(leadZip) {
    const buyers = db.prepare(`
        SELECT * FROM buyers WHERE active = 1
    `).all();

    const matches = buyers.filter(buyer => {
        if (!buyer.zipcode) return false;
        if (buyer.zipcode === leadZip) return true;
        return false;
    });

    return matches;
};
