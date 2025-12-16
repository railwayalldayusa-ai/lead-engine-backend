/**
 * CONTENT FILTER
 * ----------------------------------------------------
 * Ensures the lead is not:
 *   - a contractor ad
 *   - a spam message
 *   - an SEO listing
 */

module.exports = function contentFilter(lead) {
    const text = (lead.description || "").toLowerCase();

    const banned = [
        "we offer",
        "free inspection",
        "our roofing company",
        "call us today",
        "licensed and insured",
        "special promotion"
    ];

    if (banned.some(b => text.includes(b))) return false;

    return true;
};
