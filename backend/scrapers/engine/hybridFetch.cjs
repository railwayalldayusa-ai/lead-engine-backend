/**
 * hybridFetch.cjs
 * ---------------------------------------------------------
 * Fast HTML fetcher:
 * 1. Try axios (cheap + fast)
 * 2. If blocked, fallback to Playwright (JS-rendered pages)
 */

const axios = require("axios");
const playwright = require("playwright");

module.exports = async function hybridFetch(url) {
    try {
        // --- FAST MODE ---
        const response = await axios.get(url, {
            timeout: 8000,
            headers: {
                "User-Agent":
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
            }
        });

        return { html: response.data, mode: "axios" };
    } catch (err) {
        console.log("⚠ Axios failed, switching to Playwright:", url);
    }

    // --- PLAYWRIGHT MODE ---
    try {
        const browser = await playwright.chromium.launch({ headless: true });
        const page = await browser.newPage();

        await page.goto(url, { timeout: 15000, waitUntil: "domcontentloaded" });

        const html = await page.content();
        await browser.close();

        return { html, mode: "playwright" };
    } catch (err) {
        console.log("❌ hybridFetch FAILED:", err.message);
        return { html: "", mode: "error" };
    }
};
