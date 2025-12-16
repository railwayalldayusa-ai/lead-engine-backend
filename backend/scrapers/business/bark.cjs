/**
 * BARK SCRAPER
 * --------------------------------------------------------
 * Scrapes Bark.com for service professionals in each city.
 * Bark uses dynamic content, so Playwright is required.
 */

const logger = require("../../utils/logger.cjs");
const { cleanText } = require("../../utils/helpers.cjs");
const { runRequest } = require("../../utils/playwrightEngine.cjs");
const cityList = require("../cityList.cjs");

module.exports = async function barkScraper(city, category) {
    logger.info("[BARK] Starting Bark scraper...");

    let results = [];

    for (const c of cityList) {
        const query = encodeURIComponent(`${category} in ${c}`);
        const url = `https://www.bark.com/en/us/search/?q=${query}`;

        logger.info(`[BARK] Visiting: ${url}`);

        try {
            const html = await runRequest(url);
            if (!html) {
                logger.error("[BARK] No HTML returned.");
                continue;
            }

            // Extract business names + metadata
            const entryRegex = /<h2[^>]*class="[^"]*listing-card__title[^"]*"[^>]*>([^<]+)<\/h2>/g;
            const matches = [...html.matchAll(entryRegex)];

            for (const m of matches) {
                const name = cleanText(m[1]);
                if (!name) continue;

                results.push({
                    source: "Bark",
                    name,
                    city: c,
                    category
                });
            }

        } catch (err) {
            logger.error("[BARK] Error scraping page:", err);
        }
    }

    logger.info(`[BARK] Completed. Total: ${results.length}`);
    return results;
};
