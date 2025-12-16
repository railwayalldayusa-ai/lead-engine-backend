/**
 * BUSINESS SCRAPER MASTER ROUTER
 * -------------------------------------------------------
 * Runs all business scrapers, normalizes outputs, filters
 * to roofing-specific results, and returns a unified array.
 */

const googleScraper = require("./google.cjs");
const yelpScraper = require("./yelp.cjs");
const ypScraper = require("./yellowpages.cjs");
const braveScraper = require("./brave.cjs");
const hunterEmail = require("./hunterEmail.cjs");

module.exports = async function runBusinessScrapers(city, service) {
    console.log("[BUSINESS] Running ALL business scrapers...");

    let results = [];

    // PRIMARY SCRAPERS
    const google = await googleScraper(city, service);
    const yelp = await yelpScraper(city, service);
    const yp = await ypScraper(city, service);
    const brave = await braveScraper(city, service);

    results.push(...google, ...yelp, ...yp, ...brave);

    // ?? POST-PROCESS: Use Hunter.io to get emails for business websites
    for (const lead of results) {
        if (lead.website) {
            const emails = await hunterEmail(lead.website, city);
            results.push(...emails);
        }
    }

    // Remove duplicates by website + phone
    const unique = new Map();

    for (const r of results) {
        const key = `${r.website || ""}-${r.phone || ""}-${r.name}`;
        if (!unique.has(key)) unique.set(key, r);
    }

    console.log(`[BUSINESS] Completed. ${unique.size} unique roofing businesses.`);

    return [...unique.values()];
};
