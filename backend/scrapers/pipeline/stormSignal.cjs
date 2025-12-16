/**
 * stormSignal.cjs
 * ---------------------------------------------------------
 * Detects storm-damage related urgency.
 */

module.exports = function stormSignal(text = "") {
    const t = text.toLowerCase();

    const signals = [
        "hail",
        "wind damage",
        "leak emergency",
        "tornado",
        "tree fell",
        "insurance claim",
        "adjuster",
        "blue tarp"
    ];

    return signals.some(k => t.includes(k));
};
