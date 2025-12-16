/**
 * buyerMatch.cjs
 * ---------------------------------------------------------
 * Determines which buyers should receive a particular lead.
 */

const { load, save } = require("./buyers.cjs");

module.exports = function matchBuyers(lead) {
    const buyers = load();
    const matches = [];

    for (const b of buyers) {
        // Prevent duplicate notifications
        if (b.sent_leads.includes(lead.google_id)) continue;

        // City match (ANY buyers get everything)
        if (b.city !== "ANY" && b.city !== lead.city) continue;

        // Category match
        if (!b.categories.includes(lead.category)) continue;

        // Budget match
        if (b.budget < b.price_per_lead) continue;

        matches.push(b);
    }

    return matches;
};
