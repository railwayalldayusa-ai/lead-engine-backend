/**
 * PLAYWRIGHT SESSION (Reusable instance)
 * -----------------------------------------------------
 * Ensures only one Chromium instance is used across
 * the entire scraping pipeline for performance.
 */

const { chromium } = require("playwright");

let browser = null;
let context = null;

module.exports = {
    async start() {
        if (!browser) {
            browser = await chromium.launch({ headless: true });
            context = await browser.newContext();
        }
        return context;
    },

    async stop() {
        if (context) await context.close();
        if (browser) await browser.close();
        context = null;
        browser = null;
    }
};
