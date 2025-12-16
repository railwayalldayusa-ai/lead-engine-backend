/**
 * emailService.cjs
 * ---------------------------------------------------------
 * Sends lead notifications via Resend.
 */

const axios = require("axios");

const KEY = process.env.RESEND_API_KEY;
const FROM = process.env.EMAIL_FROM || "Lead Engine <alerts@leadengine.com>";

module.exports = async function sendEmail(buyer, lead) {
    if (!KEY) {
        console.log("❌ Missing RESEND_API_KEY — cannot send email.");
        return false;
    }

    try {
        const payload = {
            from: FROM,
            to: buyer.email,
            subject: `🔥 New Roofing Lead in ${lead.city}`,
            html: `
                <h2>New Roofing Lead</h2>
                <p><b>Business:</b> ${lead.business_name}</p>
                <p><b>City:</b> ${lead.city}</p>
                <p><b>Phone:</b> ${lead.phone}</p>
                <p><b>Website:</b> ${lead.website}</p>
                <p><b>Address:</b> ${lead.address}</p>
                <p><b>Description:</b> ${lead.description}</p>
                <p><b>Urgency:</b> ${lead.urgency}</p>
                <p><b>Source:</b> ${lead.source}</p>
                <hr/>
                <p>You subscribed for roofing leads at $${buyer.price_per_lead}/lead.</p>
            `
        };

        const res = await axios.post(
            "https://api.resend.com/emails",
            payload,
            {
                headers: {
                    Authorization: `Bearer ${KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        console.log(`📧 Email sent to ${buyer.email}`);
        return true;

    } catch (err) {
        console.log("❌ Email failed:", err.message);
        return false;
    }
};
