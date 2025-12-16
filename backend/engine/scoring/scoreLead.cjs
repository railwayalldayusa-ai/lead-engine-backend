module.exports = function scoreLead(lead) {
    let score = 0;

    if (lead.intent === "roof_leak") score += 40;
    if (lead.intent === "replacement") score += 70;
    if (lead.urgency >= 8) score += 30;

    return score;
};
