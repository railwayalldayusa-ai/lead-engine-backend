/**
 * playwrightEngine.cjs
 * ---------------------------------------------------------
 * Launches a shared Playwright browser for all scrapers.
 */

const playwright = require("playwright");

module.exports = async function launchBrowser() {
    const browser = await playwright.chromium.launch({
        headless: true,
        args: [
            "--disable-blink-features=AutomationControlled",
            "--no-sandbox",
            "--disable-setuid-sandbox"
        ]
    });

    const context = await browser.newContext({
        viewport: { width: 1280, height: 800 },
        userAgent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123 Safari/537.36"
    });

    return { browser, context };
};
