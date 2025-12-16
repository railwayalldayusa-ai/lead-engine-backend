/**
 * SIGNAL SCORE
 * -------------------------------------------------------
 * Rates how strong a user's need is based on text signals.
 */

const SIGNALS = [
    { word: "leak", weight: 50 },
    { word: "hail", weight: 40 },
    { word: "urgent", weight: 60 },
    { word: "emergency", weight: 70 },
    { word: "water", weight: 30 },
    { word: "insurance claim", weight: 45 },
];

module.exports = function signalScore(text = "") {
    const t = text.toLowerCase();
    let score = 0;

    for (const s of SIGNALS) {
        if (t.includes(s.word)) score += s.weight;
    }

    return Math.min(score, 100);
};
