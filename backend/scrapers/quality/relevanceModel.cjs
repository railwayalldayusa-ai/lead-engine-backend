/**
 * RELEVANCE MODEL
 * --------------------------------------------------------
 * Assigns a score (0-100) based on:
 * - keyword strength
 * - urgency
 * - insurance relevance
 * - length & clarity of post
 */

module.exports.scoreRelevance = function scoreRelevance(text) {
    if (!text) return 0;

    const lower = text.toLowerCase();
    let score = 0;

    // Roofing direct keywords
    const roofingKeywords = [
        "roof", "roofer", "shingle", "leak", "repair", "replace",
        "metal roof", "flat roof", "torch down", "tpo", "hail"
    ];
    roofingKeywords.forEach(word => {
        if (lower.includes(word)) score += 12;
    });

    // Urgency signals
    const urgent = ["urgent", "emergency", "need help", "right now", "asap"];
    urgent.forEach(w => {
        if (lower.includes(w)) score += 20;
    });

    // Insurance signals
    const insurance = ["claim", "adjuster", "insurance", "hail damage"];
    insurance.forEach(w => {
        if (lower.includes(w)) score += 18;
    });

    // Longer posts = more real
    if (text.length > 50) score += 10;
    if (text.length > 120) score += 10;
    if (text.length > 300) score += 10;

    if (score > 100) score = 100;
    return score;
};
