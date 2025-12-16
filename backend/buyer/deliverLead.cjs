const db = require("../db/db.cjs");
const resend = require("../utils/resendClient.cjs");

module.exports = async function deliverLeadToBuyers(lead) {
    console.log("?? Delivering lead:", lead);

    // Fetch all active buyers (later we add radius filters)
    const buyers = db.query("SELECT * FROM buyers WHERE active = 1").all();

    if (!buyers.length) {
        console.log("? No buyers to notify.");
        return;
    }

    for (const buyer of buyers) {
        console.log(`?? Sending to buyer: ${buyer.email}`);

        // Insert delivery record
        db.query(`
            INSERT INTO deliveries (buyer_id, lead_id, delivered_at, status)
            VALUES (?, ?, ?, ?)
        `).run(
            buyer.id,
            lead.raw_id,
            new Date().toISOString(),
            "sent"
        );

        // Send email
        try {
            await resend.emails.send({
                from: "Lead Engine <no-reply@leadengine.ai>",
                to: buyer.email,
                subject: `New Lead in ${lead.city} (Urgency: ${lead.urgency})`,
                html: `
                    <h2>New Lead Available</h2>
                    <p><b>City:</b> ${lead.city}</p>
                    <p><b>Zip:</b> ${lead.zipcode}</p>
                    <p><b>Description:</b> ${lead.description}</p>
                    <p><b>Source:</b> ${lead.source}</p>
                    <hr/>
                    <p>This lead was automatically delivered through your subscription.</p>
                `
            });

            console.log(`? Email sent to ${buyer.email}`);

        } catch (err) {
            console.error(`? Email error for ${buyer.email}:`, err.message);
        }
    }
};
