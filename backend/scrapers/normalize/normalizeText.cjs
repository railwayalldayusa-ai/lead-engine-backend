/**
 * NORMALIZE TEXT FOR DEDUPE & MATCHING
 * ---------------------------------------------------------
 * Provides consistent text cleaning so that two similar leads
 * match even if formatting, punctuation, or casing differs.
 */

module.exports = function normalizeText(input = "") {
    return String(input)
        .toLowerCase()
        .normalize("NFKD")                // remove accents
        .replace(/[\u0300-\u036f]/g, "")  // strip diacritics
        .replace(/[^a-z0-9\s]/g, " ")     // remove punctuation
        .replace(/\s+/g, " ")             // collapse whitespace
        .trim();
};
