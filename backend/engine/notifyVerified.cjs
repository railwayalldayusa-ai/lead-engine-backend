const db = require("../db/db.cjs");
const sendEmail = require("../notify/sendEmail.cjs");

module.exports = function notifyVerified(rawLeadId) {
    const lead = db.query("SELECT * FROM leads_raw WHERE id = ?").get(rawLeadId);
    if (!lead) return;

    const buyers = db.query(`
        SELECT * FROM buyers WHERE active = 1
    `).all();

    buyers.forEach(buyer => {
        sendEmail({
            to: buyer.email,
            subject: `?? VERIFIED ROOFING LEAD — ${lead.city}`,
            text: `
A homeowner with VERIFIED roofing damage has been identified.

Details:
${lead.description}

This lead is marked PREMIUM.  
Purchase quickly before a competitor does.
`
        });
    });

    console.log("? Verified lead delivered to buyers.");
};
