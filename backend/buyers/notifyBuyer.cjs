/**
 * notifyBuyer.cjs
 * ---------------------------------------------------------
 * Sends lead notifications via email using Resend API.
 */

const axios = require("axios");

module.exports = async function notifyBuyer(buyer, lead) {
    const RESEND_API_KEY = process.env.RESEND_API_KEY;

    if (!RESEND_API_KEY) {
        console.log("⚠ Missing RESEND_API_KEY");
        return;
    }

    const body = {
        from: "Lead Engine <alerts@leadengine.com>",
        to: buyer.email,
        subject: `🔥 New Roofing Lead in ${lead.address}`,
        html: `
            <h2>New Lead</h2>
            <p><b>Name:</b> ${lead.business_name}</p>
            <p><b>Phone:</b> ${lead.phone}</p>
            <p><b>Website:</b> ${lead.website}</p>
            <p><b>Urgency:</b> ${lead.urgency}</p>
            <p><b>AI Score:</b> ${lead.ai_score}</p>
        `
    };

    await axios.post("https://api.resend.com/emails", body, {
        headers: { Authorization: `Bearer ${RESEND_API_KEY}` }
    });

    console.log("📧 Email sent to buyer:", buyer.email);
};
