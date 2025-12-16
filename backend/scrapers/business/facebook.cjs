/**
 * FACEBOOK GROUP SCRAPER (PUBLIC SEARCH ONLY)
 * -------------------------------------------------------
 * Scrapes public Facebook group search results — no login,
 * no private data, no API usage.
 * 
 * Uses Playwright to load public search pages.
 */

const logger = require("../../utils/logger.cjs");
const { cleanText } = require("../../utils/helpers.cjs");
const { runRequest } = require("../../utils/playwrightEngine.cjs");
const cityList = require("../cityList.cjs");

module.exports = async function facebookScraper(city, category) {
    logger.info("[FACEBOOK] Starting Facebook scraper...");

    let results = [];

    for (const c of cityList) {
        const q = encodeURIComponent(`${category} ${c}`);
        const url = `https://www.facebook.com/search/groups/?q=${q}`;

        logger.info(`[FACEBOOK] Visiting: ${url}`);

        try {
            const html = await runRequest(url);
            if (!html) continue;

            // Extract group titles
            const titleRegex = /<span[^>]*>([^<]+)<\/span>/g;
            const matches = [...html.matchAll(titleRegex)];

            for (const m of matches) {
                const name = cleanText(m[1]);
                if (!name) continue;

                if (
                    name.toLowerCase().includes(category.toLowerCase()) ||
                    name.toLowerCase().includes("contractor") ||
                    name.toLowerCase().includes("repair")
                ) {
                    results.push({
                        source: "Facebook Groups",
                        group: name,
                        city: c,
                        category
                    });
                }
            }

        } catch (err) {
            logger.error("[FACEBOOK] Error:", err);
        }
    }

    logger.info(`[FACEBOOK] Completed. Found: ${results.length}`);
    return results;
};
