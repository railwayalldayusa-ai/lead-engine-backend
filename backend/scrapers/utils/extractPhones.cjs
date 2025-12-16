/**
 * extractPhones.cjs
 * ----------------------------------------
 * Extracts US phone numbers from HTML/text.
 */

module.exports = function extractPhones(html = "") {
    if (!html) return [];

    const text = html.toString().replace(/\s+/g, " ");

    const phoneRegex =
        /(\+1[-.\s]?)?(\(?\d{3}\)?)[-.\s]?\d{3}[-.\s]?\d{4}/g;

    const found = text.match(phoneRegex) || [];

    // Normalize output
    return [...new Set(found.map(p => p.trim()))];
};
