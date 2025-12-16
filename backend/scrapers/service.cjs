/**
 * SCRAPER SERVICE DISPATCHER
 * ------------------------------------------------------------
 * Provides a single entry point to call:
 *   - Business scrapers (Google, Yelp, Brave, Bing, etc.)
 *   - Seeker scrapers (Craigslist, Reddit, Nextdoor, YouTube, etc.)
 *
 * All orchestration is handled in `masterScraper.cjs`.
 */

const masterScraper = require("./masterScraper.cjs");
const seekerIndex = require("./seekers/seekerIndex.cjs");

/**
 * Run all business scrapers (Google, Yelp, Bing, Brave, etc.)
 */
async function runBusiness(city, category) {
    return await masterScraper(city, category);
}

/**
 * Run all seeker scrapers (Craigslist, Reddit, NextDoor, YouTube, etc.)
 */
async function runSeekers(city, category) {
    return await seekerIndex(city, category);
}

/**
 * Combined job for full scraping pipeline
 */
async function runAll(city, category) {
    const business = await runBusiness(city, category);
    const seekers = await runSeekers(city, category);

    return [...business, ...seekers];
}

module.exports = {
    runBusiness,
    runSeekers,
    runAll
};
