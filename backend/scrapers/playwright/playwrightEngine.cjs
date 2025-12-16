/**
 * PLAYWRIGHT ENGINE
 * ----------------------------------------------------
 * Manages Chromium browser lifecycle and provides
 * a reusable session for high-volume scraping.
 */

const { chromium } = require("playwright");

module.exports = async function playwrightEngine() {
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();

    return {
        async open(url) {
            const page = await context.newPage();
            await page.goto(url, { timeout: 20000, waitUntil: "domcontentloaded" });

            return {
                html: await page.content(),
                title: await page.title(),
                links: await page.$$eval("a", as => as.map(a => a.href))
            };
        },
        async close() {
            await context.close();
            await browser.close();
        }
    };
};
