/**
 * outreachSender.cjs
 * -------------------------------------------------------------
 * Sends outbound emails via RESEND and logs each attempt.
 */

const axios = require("axios");
const db = require("../db/database.cjs");

const RESEND_API_KEY = process.env.RESEND_API_KEY;

if (!RESEND_API_KEY) {
    console.log("❌ RESEND_API_KEY missing. Check .env");
}

module.exports.sendOutreach = async function (buyer, outreach) {
    if (!buyer || !buyer.email) {
        console.log("❌ No buyer email provided.");
        return false;
    }
    if (!outreach || !outreach.email_body) {
        console.log("❌ Outreach body missing.");
        return false;
    }

    try {
        console.log(`📨 Sending outreach to: ${buyer.email}`);

        // -------------------------------------------------------------
        // RESEND SEND API (STRICT FORMAT)
        // -------------------------------------------------------------
        const payload = {
            from: "Leads Engine <outreach@mckinneyroofingexperts.com>",
            to: buyer.email,
            subject: outreach.email_subject,
            html: outreach.email_body,
            text: outreach.email_body.replace(/<[^>]+>/g, "")
        };

        const response = await axios.post(
            "https://api.resend.com/emails",
            payload,
            {
                headers: {
                    Authorization: `Bearer ${RESEND_API_KEY}`,
                    "Content-Type": "application/json",
                    "X-Entity-Ref-ID": `outreach-${buyer.id}-${Date.now()}`
                }
            }
        );

        console.log("✔️ RESEND Accepted:", response.data?.id);

        // -------------------------------------------------------------
        // LOG INTO outreach_log
        // -------------------------------------------------------------
        db.db.run(
            `
            INSERT INTO outreach_log (buyer_id, email, sent_at, summary)
            VALUES (?, ?, ?, ?)
            `,
            [
                buyer.id,
                buyer.email,
                new Date().toISOString(),
                outreach.email_subject
            ]
        );

        return true;

    } catch (err) {
        console.log("❌ Outreach send failed:", err.response?.data || err.message);

        return false;
    }
};
