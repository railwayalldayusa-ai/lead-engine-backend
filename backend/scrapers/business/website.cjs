/**
 * WEBSITE SCRAPER
 * --------------------------------------------------------------
 * Visits business URLs found by other scrapers (Yelp, BBB, Google)
 * and attempts to extract:
 *   - email addresses
 *   - phone numbers
 *   - contact form links
 */

const logger = require("../../utils/logger.cjs");
const engine = require("../../utils/playwrightEngine.cjs");
const { extractEmails, extractPhones } = require("../../utils/helpers.cjs");

module.exports = async function websiteScraper(urls = []) {
    logger.info("[WEBSITE] Starting Website scraper...");

    let results = [];
    const browser = await engine.launchBrowser();

    for (const url of urls) {
        logger.info(`[WEBSITE] Visiting: ${url}`);

        try {
            const page = await browser.newPage();
            await engine.safeGoto(page, url);

            const html = await page.content();

            const foundEmails = extractEmails(html);
            const foundPhones = extractPhones(html);

            results.push({
                source: "Website",
                url,
                emails: foundEmails,
                phones: foundPhones,
                timestamp: new Date().toISOString()
            });

        } catch (err) {
            logger.error("[WEBSITE] Error:", err);
            continue;
        }
    }

    await browser.close();

    logger.info(`[WEBSITE] Completed. Total sites scanned: ${results.length}`);

    return results;
};
