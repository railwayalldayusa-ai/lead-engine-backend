const crypto = require("crypto");

// SIMPLE AI-LIKE SCORING 
module.exports = function scoreLead(lead) {
    const text = `${lead.title} ${lead.description}`.toLowerCase();

    let score = 0;
    let intent = "unknown";
    let urgency = 0;

    if (text.includes("leak") || text.includes("emergency")) {
        score += 50;
        intent = "emergency";
        urgency = 3;
    }
    if (text.includes("repair")) {
        score += 30;
        intent = "repair";
        urgency = Math.max(urgency, 2);
    }
    if (text.includes("quote") || text.includes("estimate")) {
        score += 20;
        intent = "shopping";
        urgency = Math.max(urgency, 1);
    }

    return {
        score,
        intent,
        urgency,
        category: "roofing",
        sellable: score >= 20 ? 1 : 0
    };
};
