/**
 * outreachRules.cjs
 * Prevents duplicate outreach messages.
 */

const db = require("../db/database.cjs");

module.exports.hasAlreadyContacted = function (buyerId, email) {
    return new Promise((resolve) => {
        db.get(
            `SELECT id FROM outreach_log WHERE buyer_id=? AND email=? LIMIT 1`,
            [buyerId, email],
            (err, row) => resolve(!!row)
        );
    });
};

module.exports.logOutreach = function (buyer, formatted) {
    const stmt = `
        INSERT INTO outreach_log (buyer_id, email, sent_at, summary)
        VALUES (?, ?, ?, ?)
    `;
    db.run(stmt, [
        buyer.id,
        buyer.email,
        new Date().toISOString(),
        formatted.email_subject
    ]);
};
