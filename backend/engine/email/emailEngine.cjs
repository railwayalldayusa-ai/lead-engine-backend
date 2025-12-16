const { Resend } = require("resend");
const resend = new Resend(process.env.RESEND_API_KEY);

module.exports = async function sendEmail(to, subject, html) {
    try {
        await resend.emails.send({
            from: "Leads <noreply@yourdomain.com>",
            to,
            subject,
            html
        });
        console.log("EMAIL SENT:", to);
    } catch (err) {
        console.error("EMAIL SEND FAILED:", err.message);
    }
};
