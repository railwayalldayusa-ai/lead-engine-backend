/**
 * BRAVE NEWS SCRAPER
 * --------------------------------------------------------------
 * Uses Brave Search API to pull recent news articles related to:
 *  - roofing companies
 *  - storm damage & hail events
 *  - homeowners asking for help
 *  - contractor disputes
 *
 * This provides extremely fresh, high-value lead indicators.
 */

const logger = require("../../utils/logger.cjs");
const { cleanText } = require("../../utils/helpers.cjs");
const { BRAVE_SEARCH_API_KEY } = require("../../config/env.cjs");
const cityList = require("../cityList.cjs");
const fetch = require("node-fetch");

module.exports = async function braveNewsScraper(city, category) {
    logger.info("[BRAVE-NEWS] Starting Brave News scraper...");

    if (!BRAVE_SEARCH_API_KEY) {
        logger.error("[BRAVE-NEWS] Missing Brave Search API key!");
        return [];
    }

    let results = [];

    for (const c of cityList) {
        const query = `${category} news ${c}`;
        const url = `https://api.search.brave.com/res/v1/news/search?q=${encodeURIComponent(query)}`;

        logger.info(`[BRAVE-NEWS] Fetching: ${url}`);

        try {
            const res = await fetch(url, {
                headers: { "X-Subscription-Token": BRAVE_SEARCH_API_KEY }
            });

            const json = await res.json();

            if (!json.news || !Array.isArray(json.news)) {
                logger.warn("[BRAVE-NEWS] No news results.");
                continue;
            }

            for (const item of json.news) {
                results.push({
                    source: "Brave News",
                    title: cleanText(item.title),
                    url: item.url || null,
                    description: cleanText(item.description || ""),
                    city: c,
                    category,
                    timestamp: new Date().toISOString()
                });
            }

        } catch (err) {
            logger.error("[BRAVE-NEWS] Error:", err);
        }
    }

    logger.info(`[BRAVE-NEWS] Completed. Found: ${results.length}`);
    return results;
};
