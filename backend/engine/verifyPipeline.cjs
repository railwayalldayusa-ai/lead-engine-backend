const verifyLead = require("../ai/verifyLead.cjs");
const db = require("../db/db.cjs");
const upgradeLead = require("../ai/upgradeLead.cjs");

module.exports = function verifyPipeline(rawLeadId) {
    const lead = db.query("
        SELECT * FROM leads_raw WHERE id = ?
    ").get(rawLeadId);

    if (!lead) return;

    const result = verifyLead(lead);

    db.query(`
        UPDATE leads_scored
        SET sellable = ?, intent = "verified"
        WHERE raw_id = ?
    `).run(result.verified ? 1 : 0, rawLeadId);

    // Create premium formatted text for buyers
    const premium = upgradeLead(lead);

    db.query(`
        UPDATE leads_raw SET description = ?
        WHERE id = ?
    `).run(premium, rawLeadId);

    console.log("? Lead verified:", rawLeadId, "Reason:", result.reason);
};
