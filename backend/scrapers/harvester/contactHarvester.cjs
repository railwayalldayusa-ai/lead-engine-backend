/**
 * CONTACT HARVESTER
 * ------------------------------------------------
 * Collects:
 *   - emails
 *   - phone numbers
 *   - websites
 */

const emailExtractor = require("../email/emailExtractor.cjs");

module.exports = function contactHarvester(input = "") {
    const text = input.toString();

    const phones = [...new Set(
        text.match(/\b[\d\(\)\-\s]{8,20}\b/g) || []
    )];

    const emails = emailExtractor(text);

    const urls =
        [...new Set(text.match(/\bhttps?:\/\/[^\s]+/gi) || [])];

    return { phones, emails, urls };
};
