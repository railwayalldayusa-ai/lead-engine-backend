/**
 * ANGI SCRAPER
 * ---------------------------------------------------------
 * Scrapes Angi (Angie’s List) provider listings.
 */

const logger = require("../../utils/logger.cjs");
const { cleanText } = require("../../utils/helpers.cjs");
const { runRequest } = require("../../utils/playwrightEngine.cjs");
const cityList = require("../cityList.cjs");

module.exports = async function angiScraper(city, category) {
    logger.info("[ANGI] Starting Angi scraper...");

    let results = [];

    for (const c of cityList) {
        const cityParam = encodeURIComponent(c.replace(/,?\s*TX/i, ""));
        const categoryParam = encodeURIComponent(category);

        const url = `https://www.angi.com/companylist/${cityParam}-${categoryParam}.htm`;

        logger.info(`[ANGI] Fetching: ${url}`);

        try {
            const html = await runRequest(url);

            if (!html || typeof html !== "string") {
                logger.error("[ANGI] Invalid HTML response");
                continue;
            }

            // Extract business names
            const matches = [...html.matchAll(/class="business-name[^"]*">([^<]+)</g)];

            matches.forEach(m => {
                const name = cleanText(m[1]);

                results.push({
                    source: "Angi",
                    name,
                    city: c,
                    category
                });
            });

        } catch (err) {
            logger.error("[ANGI] Error scraping:", err);
        }
    }

    logger.info(`[ANGI] Completed. Total results: ${results.length}`);
    return results;
};
