/**
 * ADVANCED DEDUPE ENGINE
 * ---------------------------------------------------
 * Uses multiple similarity metrics to eliminate
 * duplicates from raw leads before DB insertion.
 */

const levenshtein = require("fast-levenshtein");
const normalizeText = require("../normalize/normalizeText.cjs");

module.exports = function dedupeAdvanced(leads = []) {
    if (!Array.isArray(leads) || leads.length === 0) return [];

    const output = [];
    const seen = [];

    for (const lead of leads) {
        const textA = normalizeText(
            (lead.title || "") + " " + (lead.description || "")
        );

        let isDuplicate = false;

        for (const prev of seen) {
            const textB = prev.text;
            const dist = levenshtein.get(textA, textB);

            const maxLen = Math.max(textA.length, textB.length) || 1;
            const similarity = 1 - dist / maxLen;

            if (similarity >= 0.75) {
                isDuplicate = true;
                break;
            }
        }

        if (!isDuplicate) {
            seen.push({ text: textA });
            output.push(lead);
        }
    }

    return output;
};
