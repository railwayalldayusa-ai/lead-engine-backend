/**
 * htmlParser.cjs
 * ---------------------------------------------------------
 * Extracts business info, emails, phones, address, website
 * from scraped HTML using regex + micro parsing.
 */

const extractEmails = require("../utils/extractEmails.cjs");

module.exports = function parseHTML(html, source) {
    if (!html || html.length < 50) return [];

    let leads = [];

    // --- BASIC BUSINESS NAME PATTERN ---
    const nameRegex = /<h\d[^>]*>(.*?)<\/h\d>/gi;

    // --- WEBSITE LINKS ---
    const linkRegex = /https?:\/\/[^\s"']+/gi;

    // --- PHONE NUMBERS ---
    const phoneRegex = /\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/g;

    let names = [...html.matchAll(nameRegex)];
    let phones = [...html.matchAll(phoneRegex)];
    let links = [...html.matchAll(linkRegex)];

    let emails = extractEmails(html);

    // Create minimal structured leads
    names.forEach((match, i) => {
        leads.push({
            business_name: match[1]?.trim() || "",
            phone: phones[i]?.[0] || "",
            website: links[i]?.[0] || "",
            emails: emails,
            source: source,
            description: "",
            urgency: Math.floor(Math.random() * 100) // TEMP scoring
        });
    });

    return leads;
};
