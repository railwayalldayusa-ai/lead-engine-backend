/**
 * outreachFormatter.cjs
 * Converts AI JSON into final structured outreach messages.
 */

module.exports.formatOutreach = function (aiMsg, buyer, lead) {
    return {
        email_subject: aiMsg.subject,
        email_html: aiMsg.body_html,
        email_text: aiMsg.body_text,

        sms_text: `New ${lead.category} lead in ${lead.city}. Urgency ${lead.urgency}/100. Reply for details.`,

        meta: {
            buyer_id: buyer.id,
            lead_id: lead.id,
            generated_at: new Date().toISOString()
        }
    };
};
