/**
 * scrapers/craigslist/index.cjs
 * -----------------------------------------
 * Canonical Craigslist scraper entry
 * REQUIRED: exports { scrape }
 */

const scrapeCity = require("./craigslist.scraper.cjs");

async function scrape(cityConfig) {
    if (!cityConfig || !cityConfig.city) {
        throw new Error("Invalid city config passed to craigslist.scrape");
    }

    return await scrapeCity(cityConfig);
}

module.exports = { scrape };
