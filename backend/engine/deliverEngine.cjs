const db = require("../db/db.cjs");
const sendEmail = require("../notify/sendEmail.cjs");

module.exports = function deliverLead(rawLeadId) {
    const lead = db.query("SELECT * FROM leads_raw WHERE id = ?").get(rawLeadId);
    if (!lead) return;

    const buyers = db.query(`
        SELECT * FROM buyers
        WHERE active = 1
    `).all();

    for (const buyer of buyers) {
        // insert pending delivery
        db.query(`
            INSERT INTO deliveries (buyer_id, lead_id, delivered_at, status)
            VALUES (?, ?, datetime("now"), "delivered")
        `).run(buyer.id, rawLeadId);

        // Send email
        sendEmail({
            to: buyer.email,
            subject: `New Roofing Lead in ${lead.city}`,
            text: `Lead details:\n${lead.title}\n${lead.description}\n\nLogin to buy this lead.`
        });
    }

    console.log("? Delivered lead:", rawLeadId);
};
