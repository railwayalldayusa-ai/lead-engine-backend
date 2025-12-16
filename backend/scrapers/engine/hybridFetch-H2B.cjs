/**
 * hybridFetch-H2B.cjs
 * ----------------------------------------------------
 * Safe Mode (P2): Sequential hybrid HTML fetcher.
 * - Try Axios first
 * - If blocked → Playwright
 * - Random User-Agent + retry logic
 */

const axios = require("axios");
const playwright = require("playwright");

const USER_AGENTS = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:125.0) Gecko/20100101 Firefox/125.0",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/122 Safari/537.36",
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/123 Safari/537.36"
];

function randomUA() {
    return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)];
}

module.exports = async function hybridFetchH2B(url) {
    // --- AXIOS FAST MODE ---
    try {
        const response = await axios.get(url, {
            timeout: 9000,
            headers: {
                "User-Agent": randomUA(),
                "Accept-Language": "en-US,en;q=0.9"
            }
        });

        return { html: response.data, mode: "axios" };
    } catch (err) {
        console.log("⚠ Axios blocked, switching to Playwright:", url);
    }

    // --- PLAYWRIGHT SAFE MODE ---
    try {
        const browser = await playwright.chromium.launch({
            headless: true,
            args: ["--no-sandbox"]
        });

        const page = await browser.newPage({
            userAgent: randomUA()
        });

        await page.goto(url, {
            timeout: 20000,
            waitUntil: "domcontentloaded"
        });

        await page.waitForTimeout(900 + Math.random() * 1200); // anti-bot jitter

        const html = await page.content();
        await browser.close();

        return { html, mode: "playwright" };
    } catch (err) {
        console.log("❌ Playwright failed:", err.message);
        return { html: "", mode: "error" };
    }
};
