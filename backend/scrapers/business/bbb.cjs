/**
 * BBB SCRAPER (Better Business Bureau)
 * --------------------------------------------------------------
 * Scrapes BBB business listings for roofing contractors.
 * Extracts:
 *  - business name
 *  - URL
 *  - rating summary if available
 */

const logger = require("../../utils/logger.cjs");
const { cleanText } = require("../../utils/helpers.cjs");
const engine = require("../../utils/playwrightEngine.cjs");
const cityList = require("../cityList.cjs");

module.exports = async function bbbScraper(category) {
    logger.info("[BBB] Starting BBB scraper...");

    let results = [];
    const browser = await engine.launchBrowser();

    for (const city of cityList) {
        const query = `${category} contractors ${city}`;
        const url = `https://www.bbb.org/search?find_text=${encodeURIComponent(query)}`;

        logger.info(`[BBB] Visiting: ${url}`);

        try {
            const page = await browser.newPage();
            await engine.safeGoto(page, url);

            // Parse business listings
            const listings = await page.$$eval(".SearchResults__ResultItem", cards =>
                cards.map(card => {
                    const title = card.querySelector("a")?.innerText || "";
                    const link = card.querySelector("a")?.href || "";
                    const rating = card.querySelector(".Rating__RatingContainer")?.innerText || "";

                    return {
                        source: "BBB",
                        title,
                        url: link,
                        rating,
                    };
                })
            );

            const cleaned = listings.map(x => ({
                source: "BBB",
                city,
                title: cleanText(x.title),
                url: x.url,
                rating: cleanText(x.rating),
                timestamp: new Date().toISOString()
            }));

            results.push(...cleaned);

        } catch (err) {
            logger.error("[BBB] Error:", err);
            continue;
        }
    }

    await browser.close();
    logger.info(`[BBB] Completed. Total: ${results.length}`);

    return results;
};
