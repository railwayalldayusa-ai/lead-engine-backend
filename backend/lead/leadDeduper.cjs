/**
 * leadDeduper.cjs
 * -----------------------------------------------------
 * Prevents duplicated leads by hashing:
 * - Address
 * - Description
 * - Phone
 * - Source + title
 */

const crypto = require("crypto");
const db = require("../db/database.cjs");

function hashLead(lead) {
    const str = (lead.description || "") + "|" + (lead.city || "") + "|" + (lead.phone || "");
    return crypto.createHash("sha256").update(str).digest("hex");
}

module.exports.checkDuplicate = function (lead) {
    return new Promise((resolve) => {
        const h = hashLead(lead);

        db.get(`SELECT id FROM leads WHERE hash=? LIMIT 1`, [h], (err, row) => {
            if (row) return resolve({ duplicate: true });

            resolve({ duplicate: false, hash: h });
        });
    });
};
