/**
 * EMAIL EXTRACTOR
 * ---------------------------------------
 * Pulls emails from arbitrary HTML, text,
 * JavaScript, JSON, or page metadata.
 */

module.exports = function emailExtractor(input = "") {
    const text = input.toString();
    const regex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}/g;
    const matches = text.match(regex) || [];
    return [...new Set(matches)];
};
