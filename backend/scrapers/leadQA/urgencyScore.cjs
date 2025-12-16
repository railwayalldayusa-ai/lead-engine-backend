/**
 * URGENCY SCORE
 * ------------------------------------------
 * Measures how quickly the homeowner needs help.
 */

module.exports = function urgencyScore(lead) {
    const text = lead.description?.toLowerCase() || "";
    let score = 20;

    if (text.includes("now")) score += 30;
    if (text.includes("asap")) score += 40;
    if (text.includes("immediately")) score += 50;
    if (text.includes("water coming")) score += 40;
    if (text.includes("storm")) score += 25;

    return Math.min(100, score);
};
