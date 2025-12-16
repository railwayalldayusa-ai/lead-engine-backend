/**
 * YELLOWPAGES SCRAPER
 * ---------------------------------------------------------
 * Scrapes business listings from YellowPages via Playwright.
 */

const logger = require("../../utils/logger.cjs");
const { cleanText } = require("../../utils/helpers.cjs");
const { runRequest } = require("../../utils/playwrightEngine.cjs");
const cityList = require("../cityList.cjs");

module.exports = async function yellowPagesScraper(city, category) {
    logger.info("[YP] Starting YellowPages scraper...");

    let results = [];

    for (const c of cityList) {
        const url = `https://www.yellowpages.com/search?search_terms=${encodeURIComponent(category)}&geo_location_terms=${encodeURIComponent(c)}`;
        
        logger.info(`[YP] Fetching: ${url}`);

        try {
            const html = await runRequest(url);

            if (!html || typeof html !== "string") {
                logger.error("[YP] Empty or invalid HTML");
                continue;
            }

            const entries = [...html.matchAll(/class="business-name".*?>(.*?)<\/a>/gs)];

            entries.forEach(entry => {
                const name = cleanText(entry[1]);

                results.push({
                    source: "YellowPages",
                    name,
                    address: c,
                    city: c,
                    category
                });
            });

        } catch (err) {
            logger.error("[YP] Error scraping", err);
        }
    }

    logger.info(`[YP] Completed. Total results: ${results.length}`);
    return results;
};
