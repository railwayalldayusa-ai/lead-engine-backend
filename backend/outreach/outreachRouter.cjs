/**
 * outreachRouter.cjs
 * Handles:
 * - AI generation
 * - Formatting
 * - Duplicate prevention
 * - Sending via Resend
 */

const axios = require("axios");
const aiGen = require("./aiOutreachGenerator.cjs");
const formatter = require("./outreachFormatter.cjs");
const rules = require("./outreachRules.cjs");

const RESEND_API_KEY = process.env.RESEND_API_KEY;

module.exports.executeOutreach = async function (buyer, lead) {
    try {
        // prevent duplicates
        const already = await rules.hasAlreadyContacted(buyer.id, buyer.email);
        if (already) {
            console.log(`OUTREACH SKIPPED — Already contacted ${buyer.email}`);
            return false;
        }

        // create AI email
        const aiMsg = await aiGen.generateOutreach(buyer, lead);

        // format it
        const formatted = formatter.formatOutreach(aiMsg, buyer, lead);

        // send email through Resend
        await axios.post(
            "https://api.resend.com/emails",
            {
                from: "LeadEngine Outreach <noreply@leadengine.com>",
                to: buyer.email,
                subject: formatted.email_subject,
                html: formatted.email_html,
                text: formatted.email_text
            },
            {
                headers: { Authorization: `Bearer ${RESEND_API_KEY}` }
            }
        );

        // store log
        rules.logOutreach(buyer, formatted);

        console.log(`OUTREACH SENT → ${buyer.email}`);
        return true;

    } catch (err) {
        console.log("OUTREACH ROUTER ERROR:", err.message);
        return false;
    }
};
