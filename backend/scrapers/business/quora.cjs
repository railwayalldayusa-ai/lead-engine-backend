/**
 * QUORA SCRAPER
 * -------------------------------------------------------
 * Scrapes Quora search pages for service-related questions.
 * No login, no private data — only public search results.
 */

const logger = require("../../utils/logger.cjs");
const { cleanText } = require("../../utils/helpers.cjs");
const { runRequest } = require("../../utils/playwrightEngine.cjs");
const cityList = require("../cityList.cjs");

module.exports = async function quoraScraper(city, category) {
    logger.info("[QUORA] Starting Quora scraper...");

    let results = [];

    for (const c of cityList) {
        const q = encodeURIComponent(`best ${category} in ${c}`);
        const url = `https://www.quora.com/search?q=${q}`;

        logger.info(`[QUORA] Visiting: ${url}`);

        try {
            const html = await runRequest(url);
            if (!html) continue;

            // Extract question titles
            const questionRegex = /<a[^>]+class="[^"]*q-box[^"]*"[^>]*>(.*?)<\/a>/gs;
            const matches = [...html.matchAll(questionRegex)];

            for (const m of matches) {
                const text = cleanText(m[1]);
                if (!text) continue;

                // Only keep relevant questions
                if (
                    text.toLowerCase().includes(category.toLowerCase()) ||
                    text.toLowerCase().includes("repair") ||
                    text.toLowerCase().includes("contractor")
                ) {
                    results.push({
                        source: "Quora",
                        question: text,
                        city: c,
                        category
                    });
                }
            }

        } catch (err) {
            logger.error("[QUORA] Error:", err);
        }
    }

    logger.info(`[QUORA] Completed. Found: ${results.length}`);
    return results;
};
