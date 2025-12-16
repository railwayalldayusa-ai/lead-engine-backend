/**
 * BUSINESS SCRAPER
 * ----------------------------------------------------
 * Used for business listings from:
 *   - Google
 *   - Yelp
 *   - Bing
 *   - Brave
 *
 * Takes raw business listing HTML and:
 *   - extracts name
 *   - extracts address
 *   - extracts phone
 *   - extracts website
 *   - extracts emails (via website scrape)
 */

const extractEmails = require("../utils/extractEmails.cjs");
const extractPhones = require("../utils/extractPhones.cjs");
const websiteScraper = require("../website/websiteScraper.cjs");

module.exports = async function businessScraper(html, city) {
    html = html || "";

    const listing = {
        city,
        name: null,
        address: null,
        phone: null,
        website: null,
        emails: [],
        source: "business",
        scraped_at: new Date().toISOString()
    };

    // NAME
    const nm = html.match(/<h3[^>]*>(.*?)<\/h3>/i);
    listing.name = nm ? nm[1].replace(/<.*?>/g, "") : null;

    // ADDRESS
    const ad = html.match(/"address":"([^"]+)"/i);
    listing.address = ad ? ad[1] : null;

    // PHONE
    listing.phone = extractPhones(html)[0] || null;

    // WEBSITE
    const ws = html.match(/"website":"([^"]+)"/i);
    listing.website = ws ? ws[1] : null;

    // EMAILS (if website available)
    if (listing.website) {
        try {
            const web = await websiteScraper(listing.website);
            listing.emails = web.emails || [];
        } catch (_) {}
    }

    return listing;
};
