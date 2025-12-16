/**
 * contactTools.cjs
 * Extracts emails + phones reliably from text blocks.
 */

module.exports.extractContacts = function extractContacts(text = "") {
    const emails = [
        ...text.matchAll(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g)
    ].map(m => m[0]);

    const phones = [
        ...text.matchAll(/\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g)
    ].map(m => m[0]);

    return {
        email: emails[0] || "",
        phone: phones[0] || ""
    };
};
