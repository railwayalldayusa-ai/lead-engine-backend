/**
 * QUALITY ROUTER
 * ---------------------------------------------------------
 * Applies scoring, spam removal, category tagging,
 * and returns only validated roofing leads.
 */

const scoreLead = require("./qualityEngine.cjs");

module.exports = async function processQuality(leads = []) {
    const final = [];

    for (const lead of leads) {
        const evaluated = scoreLead(lead);

        if (!evaluated.rejected) {
            final.push(evaluated);
        }
    }

    // sort highest score ? lowest
    final.sort((a, b) => b.score - a.score);

    return final;
};
