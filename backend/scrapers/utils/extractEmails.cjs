/**
 * extractEmails.cjs
 * --------------------------------------------------
 * Extracts ALL emails safely from HTML or raw text.
 */

module.exports = function extractEmails(str) {
    if (!str || typeof str !== "string") return [];

    const emailRegex =
        /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;

    const found = str.match(emailRegex);
    return found ? [...new Set(found)] : [];
};
