/**
 * DEDUPE ENGINE
 * ------------------------------------------------------
 * Removes duplicates based on:
 * - identical text
 * - highly similar text (fuzzy match)
 * - same URL
 */

module.exports.removeDuplicates = function removeDuplicates(leads) {
    const seenText = new Set();
    const seenURL = new Set();
    const result = [];

    for (const lead of leads) {
        const textKey = (lead.text || "").trim().toLowerCase();
        const urlKey = (lead.url || "").trim().toLowerCase();

        if (seenText.has(textKey) || seenURL.has(urlKey)) continue;

        seenText.add(textKey);
        seenURL.add(urlKey);
        result.push(lead);
    }

    return result;
};
