const db = require("../db/db.cjs");

module.exports = function premiumize(leadId) {
    db.query(`
        UPDATE leads_scored
        SET sellable = 1, urgency = 10, score = 100
        WHERE raw_id = ?
    `).run(leadId);

    console.log("? Lead upgraded to PREMIUM:", leadId);
};
