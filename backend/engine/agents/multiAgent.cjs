const intentAgent = require("./seekerIntent.cjs");
const scoreLead = require("../scoring/scoreLead.cjs");
const normalize = require("../normalize/normalizeLead.cjs");

module.exports = async function multiAgent(rawLead) {
    const interpreted = await intentAgent(rawLead.text);

    if (!interpreted.isRoofing) return null;

    const normalized = normalize({
        ...rawLead,
        intent: interpreted.intent,
        urgency: interpreted.urgency
    });

    const finalScore = scoreLead(normalized);

    return {
        ...normalized,
        score: finalScore
    };
};
