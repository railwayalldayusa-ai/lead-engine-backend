/**
 * HOMEADVISOR SCRAPER
 * ---------------------------------------------------------
 * Scrapes HomeAdvisor contractor listings for leads.
 */

const logger = require("../../utils/logger.cjs");
const { cleanText } = require("../../utils/helpers.cjs");
const { runRequest } = require("../../utils/playwrightEngine.cjs");
const cityList = require("../cityList.cjs");

module.exports = async function homeAdvisorScraper(city, category) {
    logger.info("[HOMEADVISOR] Starting HomeAdvisor scraper...");

    let results = [];

    for (const c of cityList) {
        const cityParam = encodeURIComponent(c.replace(/,?\s*TX/i, ""));
        const categoryParam = encodeURIComponent(category);

        const url = `https://www.homeadvisor.com/c.${cityParam}.${categoryParam}.html`;

        logger.info(`[HOMEADVISOR] Fetching: ${url}`);

        try {
            const html = await runRequest(url);
            if (!html) {
                logger.error("[HOMEADVISOR] No HTML returned");
                continue;
            }

            const matches = [...html.matchAll(/class="pro-name[^"]*">([^<]+)</g)];

            for (const m of matches) {
                const name = cleanText(m[1]);

                results.push({
                    source: "HomeAdvisor",
                    name,
                    city: c,
                    category
                });
            }

        } catch (err) {
            logger.error("[HOMEADVISOR] Error during scrape", err);
        }
    }

    logger.info(`[HOMEADVISOR] Completed. Total: ${results.length}`);
    return results;
};
