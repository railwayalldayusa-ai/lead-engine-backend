/**
 * OUTREACH EMAIL BUILDER
 * -----------------------------------------------------
 * Builds homeowner outreach email templates based on:
 *   - urgency
 *   - damage type
 *   - location
 */

module.exports = function outreachEmailBuilder(lead) {
    const urgency = lead.urgency || 50;
    const tone = urgency > 70 ? "urgent" : "standard";

    const message = `
Hello,

I noticed your post regarding ${lead.description?.slice(0, 80) || "roof repair"} in ${lead.city}.
We assist homeowners with fast, reliable roofing support including emergency services.

If you still need help, reply here and we can connect you with a qualified roofer immediately.

Thank you.
    `;

    return {
        to: lead.emails?.[0] || null,
        subject: `Regarding your ${tone} roofing request`,
        body: message.trim()
    };
};
