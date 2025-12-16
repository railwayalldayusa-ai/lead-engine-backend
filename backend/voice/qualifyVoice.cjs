const voiceBot = require("../ai/voiceBot.cjs");
const verifyLead = require("../ai/verifyLead.cjs");
const db = require("../db/db.cjs");

module.exports = function qualifyVoice(leadId, transcript) {
    const response = voiceBot(transcript);
    const verified = verifyLead({ description: transcript });

    db.query(`
        UPDATE leads_scored
        SET sellable = ?, intent = "voice-verified"
        WHERE raw_id = ?
    `).run(verified.verified ? 1 : 0, leadId);

    return {
        bot_reply: response,
        verified: verified.verified,
        reason: verified.reason
    };
};
