const db = require("../db/db.cjs");
const matchBuyer = require("./matchEngine.cjs");
const sendLeadEmail = require("../email/sendLeadEmail.cjs");

module.exports = async function deliverSellable() {
    const leads = db.query(`
        SELECT * FROM leads_raw 
        WHERE id NOT IN (SELECT lead_id FROM deliveries)
        ORDER BY scraped_at DESC
    `).all();

    for (const lead of leads) {
        const buyer = matchBuyer(lead);
        if (!buyer) {
            console.log("No buyer match for lead:", lead.id);
            continue;
        }

        // FREE FIRST LEAD
        const count = db.query(`
            SELECT COUNT(*) AS c FROM deliveries WHERE buyer_id = ?
        `).get(buyer.id).c;

        const free = count === 0;

        await sendLeadEmail(buyer, lead, free);
    }
};
