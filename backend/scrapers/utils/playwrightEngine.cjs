/**
 * Playwright Engine – REAL Browser Mode
 * Required for Craigslist / Yelp / YP.
 */

const { chromium } = require("playwright");
const logger = require("./logger.cjs");

module.exports.runWithBrowser = async function (callback) {
    let browser;
    try {
        browser = await chromium.launch({
            headless: false,
            slowMo: 50,
            args: [
                "--disable-blink-features=AutomationControlled",
                "--disable-web-security",
                "--disable-features=IsolateOrigins,site-per-process",
                "--no-sandbox",
            ]
        });

        const context = await browser.newContext({
            viewport: { width: 1400, height: 900 },
            userAgent:
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) " +
                "AppleWebKit/537.36 (KHTML, like Gecko) " +
                "Chrome/120.0.0.0 Safari/537.36",
        });

        const page = await context.newPage();

        // Anti-detection
        await page.addInitScript(() => {
            Object.defineProperty(navigator, "webdriver", { get: () => false });
        });

        return await callback(page);

    } catch (err) {
        logger.error("[ENGINE] Playwright error:");
        logger.error(err.stack || err.message);
        return [];
    } finally {
        if (browser) await browser.close();
    }
};
