/**
 * GOOGLE NEWS SCRAPER
 * ------------------------------------------------------------------
 * Finds local news articles mentioning roofing companies,
 * storm damage, contractor disputes, insurance claims,
 * or city-specific roofing topics.
 * 
 * This is HIGH-VALUE for:
 *  - identifying active roofing companies  
 *  - finding homeowners currently seeking repairs  
 *  - locating storm-hit neighborhoods
 */

const logger = require("../../utils/logger.cjs");
const { cleanText } = require("../../utils/helpers.cjs");
const { runRequest } = require("../../utils/playwrightEngine.cjs");
const cityList = require("../cityList.cjs");

module.exports = async function googleNewsScraper(city, category) {
    logger.info("[GNEWS] Running Google News scraper...");

    let results = [];

    for (const c of cityList) {
        const q = encodeURIComponent(`${category} ${c}`);
        const url = `https://news.google.com/search?q=${q}&hl=en-US&gl=US&ceid=US:en`;

        logger.info(`[GNEWS] Visiting: ${url}`);

        try {
            const html = await runRequest(url);
            if (!html) continue;

            // Extract headlines
            const headlineRegex = /<a[^>]*class="DY5T1d[^>]*>(.*?)<\/a>/g;
            const matches = [...html.matchAll(headlineRegex)];

            for (const match of matches) {
                const title = cleanText(match[1]);
                if (!title) continue;

                results.push({
                    source: "Google News",
                    title,
                    city: c,
                    category,
                    timestamp: new Date().toISOString()
                });
            }

        } catch (err) {
            logger.error("[GNEWS] Error:", err);
        }
    }

    logger.info(`[GNEWS] Completed. Found: ${results.length}`);
    return results;
};
