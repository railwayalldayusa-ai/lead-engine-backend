const Database = require("better-sqlite3");
const sendEmail = require("../email/emailEngine.cjs");
const db = new Database("backend/db/leads.db");
const createCheckout = require("../../routes/helpers/createCheckoutLink.cjs");

module.exports = async function deliverLead(buyer, lead) {
    const prev = db.prepare(`
        SELECT * FROM deliveries 
        WHERE buyer_id = ? AND lead_id = ?
    `).get(buyer.id, lead.id);

    if (prev) return "already delivered";

    const deliveries = db.prepare(`
        SELECT COUNT(*) AS count FROM deliveries WHERE buyer_id = ?
    `).get(buyer.id);

    const firstFree = deliveries.count == 0;

    let checkoutUrl = null;

    if (!firstFree) {
        checkoutUrl = await createCheckout(lead.id);
    }

    const html = `
        <h2>You have a new roofing lead</h2>
        <p><strong>Lead:</strong> ${lead.title}</p>
        <p><strong>Description:</strong> ${lead.description}</p>
        <p><strong>Source:</strong> ${lead.source}</p>
        <p><strong>Contact:</strong> ${lead.contact_email || "No email"} / ${lead.phone || "N/A"}</p>
        ${firstFree 
            ? "<p><strong>Your first lead is FREE.</strong></p>"
            : `<p><strong>Purchase lead:</strong> <a href="${checkoutUrl}">Buy Lead</a></p>`
        }
    `;

    await sendEmail(buyer.email, "New Roofing Lead", html);

    db.prepare(`
        INSERT INTO deliveries (buyer_id, lead_id, delivered_at, status)
        VALUES (?, ?, ?, ?)
    `).run(buyer.id, lead.id, new Date().toISOString(), firstFree ? "free" : "pending");

    return "delivered";
};
