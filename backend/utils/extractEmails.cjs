/**
 * extractEmails.cjs
 * --------------------------------------------------
 * Extracts emails from HTML or text using regex.
 */
module.exports = function extractEmails(html) {
    if (!html || typeof html !== "string") return [];
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    return html.match(emailRegex) || [];
};
