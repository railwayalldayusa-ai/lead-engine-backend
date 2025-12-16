/**
 * CREDIBILITY SCORE
 * ------------------------------------------
 * Checks if input comes from a real homeowner.
 */

module.exports = function credibilityScore(lead) {
    let score = 50;

    if (lead.emails?.length) score += 15;
    if (lead.phones?.length) score += 20;
    if (lead.description?.length > 40) score += 10;

    // penalize business-like keywords
    if (/we offer|licensed|free estimates/gi.test(lead.description || "")) {
        score -= 40;
    }

    return Math.max(0, Math.min(100, score));
};
