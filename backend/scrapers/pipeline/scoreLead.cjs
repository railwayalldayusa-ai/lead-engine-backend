/**
 * SCORE LEAD
 * -----------------------------------------------------
 * Combines:
 *  - urgencyScore
 *  - signalScore
 *  - credibilityScore
 */

const signalScore = require("../leadQA/signalScore.cjs");
const urgencyScore = require("../leadQA/urgencyScore.cjs");
const credibilityScore = require("../leadQA/credibilityScore.cjs");

module.exports = function scoreLead(lead) {
    const s = signalScore(lead.description || "");
    const u = urgencyScore(lead);
    const c = credibilityScore(lead);

    const combined =
        Math.round((s * 0.4) + (u * 0.4) + (c * 0.2));

    return {
        ...lead,
        quality_score: combined
    };
};
