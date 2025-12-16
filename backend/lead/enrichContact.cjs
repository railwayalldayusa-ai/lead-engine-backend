/**
 * enrichContact.cjs
 * -----------------------------------------------------
 * Attempts to enrich a business lead with:
 * - Domain guess
 * - Email pattern guess
 * - Favicon extraction
 */

const fetch = require("node-fetch");

function cleanName(name = "") {
    return name.toLowerCase().replace(/[^a-z0-9]/g, "");
}

module.exports.enrichContact = async function (lead) {
    const enriched = {};

    // GUESS DOMAIN FROM BUSINESS NAME
    if (lead.business_name) {
        const guess = cleanName(lead.business_name);
        enriched.guessed_domain = guess ? `${guess}.com` : "";
    }

    // BASIC EMAIL PATTERNS
    if (enriched.guessed_domain) {
        enriched.guessed_email_1 = `info@${enriched.guessed_domain}`;
        enriched.guessed_email_2 = `contact@${enriched.guessed_domain}`;
        enriched.guessed_email_3 = `support@${enriched.guessed_domain}`;
    }

    // TRY FETCHING FAVICON
    if (lead.website) {
        try {
            const faviconUrl = new URL("/favicon.ico", lead.website).href;
            const res = await fetch(faviconUrl, { method: "HEAD" });
            enriched.favicon = res.ok ? faviconUrl : null;
        } catch (e) {
            enriched.favicon = null;
        }
    }

    return enriched;
};
