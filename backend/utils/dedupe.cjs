const crypto = require("crypto");

function normalize(str) {
    return str.toLowerCase().trim().replace(/\s+/g, " ");
}

function generateHash(lead) {
    const payload = `${normalize(lead.city)}|${lead.zipcode}|${normalize(lead.description)}`;
    return crypto.createHash("sha1").update(payload).digest("hex");
}

module.exports = {
    getLeadHash: generateHash,

    isDuplicateExisting(db, leadHash) {
        return new Promise((resolve) => {
            db.get(
                "SELECT id FROM leads WHERE hash = ? LIMIT 1",
                [leadHash],
                (err, row) => {
                    if (err) return resolve(true); // fail-safe: skip duplicate
                    resolve(!!row);
                }
            );
        });
    }
};
