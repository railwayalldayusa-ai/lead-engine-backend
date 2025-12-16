/**
 * WEBSITE EMAIL EXTRACTOR
 * ----------------------------------------------------
 * Extracts all email addresses found in HTML.
 */

module.exports = function websiteEmailExtractor(html) {
    if (!html) return [];

    const regex = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi;
    const found = html.match(regex) || [];

    return [...new Set(found)];
};
