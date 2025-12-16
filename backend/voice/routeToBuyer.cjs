const db = require("../db/db.cjs");

module.exports = function routeToBuyer(leadId) {
    const lead = db.query("SELECT * FROM leads_raw WHERE id = ?").get(leadId);

    const buyers = db.query(`
        SELECT * FROM buyers 
        WHERE active = 1
        ORDER BY radius ASC
    `).all();

    if (!buyers.length) return null;

    // Pick closest buyer by ZIP radius later
    return {
        buyer: buyers[0],
        message: `
A homeowner has confirmed roofing damage.

City: ${lead.city}
Issue: ${lead.description}

Call them immediately.
        `
    };
};
