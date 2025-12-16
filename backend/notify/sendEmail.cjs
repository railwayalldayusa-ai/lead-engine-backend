const axios = require("axios");

module.exports = async function sendEmail({ to, subject, text }) {
    try {
        await axios.post("https://api.resend.com/emails", {
            from: "LeadEngine <noreply@leadengine.com>",
            to,
            subject,
            text
        }, {
            headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}` }
        });

        console.log("? Email delivered to", to);
    } catch (err) {
        console.error("Email delivery error:", err.message);
    }
};
