const db = require("../db/db.cjs");
const matchBuyers = require("./buyerMatcher.cjs");
const resend = require("../utils/resendClient.cjs");

module.exports = async function deliverLead(lead) {
    const buyers = matchBuyers(lead);
    if (!buyers.length) {
        console.log("? NO BUYERS MATCH THIS LEAD");
        return;
    }

    for (const b of buyers) {
        await resend.emails.send({
            from: "Roofing Leads <notify@mckinneyroofingexperts.com>",
            to: b.email,
            subject: "New Roofing Lead Available",
            html: `
                <h1>New Lead</h1>
                <p>${lead.description}</p>
                <p><b>City:</b> ${lead.city}</p>
                <p><b>Urgency Score:</b> ${lead.urgency}</p>
            `
        });

        db.query(`
            INSERT INTO deliveries (buyer_id, lead_id, delivered_at, status)
            VALUES (?, ?, ?, ?)
        `).run(b.id, lead.raw_id, new Date().toISOString(), "sent");

        console.log("?? Delivered to:", b.email);
    }
};
