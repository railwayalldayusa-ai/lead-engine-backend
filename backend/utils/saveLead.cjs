const validateLead = require("./leadValidator.cjs");
const { getLeadHash, isDuplicateExisting } = require("./dedupe.cjs");
const db = require("../db/database.cjs");

module.exports = async function saveLead(lead) {
    // 1. Validate
    const validation = validateLead(lead);
    if (!validation.valid) {
        console.log(`? Invalid lead skipped: ${validation.error}`);
        return { saved: false, reason: validation.error };
    }

    // 2. Generate hash
    const leadHash = getLeadHash(lead);

    // 3. Check duplicate
    const isDuplicate = await isDuplicateExisting(db, leadHash);
    if (isDuplicate) {
        console.log("?? Duplicate lead skipped.");
        return { saved: false, reason: "duplicate" };
    }

    // 4. Insert
    return new Promise((resolve) => {
        db.run(
            `INSERT INTO leads (city, zipcode, description, urgency, source, hash, emailed)
             VALUES (?, ?, ?, ?, ?, ?, 0)`,
            [
                lead.city,
                lead.zipcode,
                lead.description,
                lead.urgency,
                lead.source,
                leadHash,
            ],
            function (err) {
                if (err) {
                    console.log("? Lead insert error:", err.message);
                    resolve({ saved: false, reason: err.message });
                } else {
                    console.log("? Lead saved:", lead.city, lead.zipcode);
                    resolve({ saved: true, id: this.lastID });
                }
            }
        );
    });
};
