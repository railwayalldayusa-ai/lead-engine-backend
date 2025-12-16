const db = require("../db/db.cjs");

module.exports = function autoDialer(limit = 20) {
    const leads = db.query(`
        SELECT * FROM leads_raw
        WHERE phone IS NOT NULL AND phone != ""
        ORDER BY id DESC
        LIMIT ?
    `).all(limit);

    return leads.map(l => ({
        to: l.phone,
        lead_id: l.id,
        script: "Hi! This is the Roofing Damage Verification Line. I have a few quick questions about your roofing issue."
    }));
};
