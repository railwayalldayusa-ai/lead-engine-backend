/**
 * CONTACT EXTRACTOR
 * -------------------------------------------------------
 * Extracts:
 * - emails
 * - phone numbers
 * - possible addresses
 */

module.exports.extractFields = function extractFields(text) {
    if (!text) return {};

    const lower = text.toLowerCase();

    // EMAILS
    const emailMatches = text.match(/[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/g) || [];

    // PHONE NUMBERS
    const phoneMatches = text.match(/(\+?1[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/g) || [];

    // ADDRESSES (very basic, upgradeable)
    const addressMatches = text.match(/\d{3,5}\s+[A-Za-z0-9.\s]+(St|Street|Rd|Road|Ln|Lane|Dr|Drive|Ave|Avenue)/gi) || [];

    return {
        emails: emailMatches,
        phones: phoneMatches,
        addresses: addressMatches
    };
};
