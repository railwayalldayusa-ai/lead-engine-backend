/**
 * Playwright Engine (HEADLESS MODE)
 * ---------------------------------------------------------------
 * This engine ensures ALL scrapers use a single consistent,
 * stable, headless Playwright environment.
 */

const playwright = require("playwright");
const logger = require("./logger.cjs");

async function runWithBrowser(fn) {
    let browser;
    try {
        browser = await playwright.chromium.launch({
            headless: true,
            args: ["--no-sandbox", "--disable-setuid-sandbox"],
        });

        const context = await browser.newContext({
            viewport: { width: 1280, height: 800 },
            userAgent:
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
                "(KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        });

        const page = await context.newPage();

        return await fn(page);
    } catch (err) {
        logger.error("[ENGINE] Playwright error:", err);
        return null;
    } finally {
        if (browser) await browser.close();
    }
}

module.exports = {
    runWithBrowser,
};
