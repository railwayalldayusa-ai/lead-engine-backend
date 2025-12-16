/**
 * leadHistory.cjs
 * -----------------------------------------------------
 * Records all changes to lead states for auditing.
 */

const db = require("../db/database.cjs");

module.exports.recordLeadHistory = function (leadId, event, details = "") {
    const stmt = `
        INSERT INTO lead_history (lead_id, event, details, timestamp)
        VALUES (?, ?, ?, ?)
    `;

    db.run(stmt, [
        leadId,
        event,
        details,
        new Date().toISOString()
    ]);
};
