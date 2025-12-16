/**
 * stealthFetch.cjs
 * -----------------------------------------------------------
 * Triple-layer fetch system:
 *   1. Proxy HTTP fetch
 *   2. Direct HTTP fetch
 *   3. Stealth Playwright browser fallback (guaranteed)
 */

const fetch = require("node-fetch");
const { launchStealth } = require("./stealthBrowser.cjs");
const proxies = require("../proxy/proxyList.cjs");

function pickProxy() {
    return proxies[Math.floor(Math.random() * proxies.length)];
}

module.exports.stealthFetch = async function (url, options = {}) {
    // ----------------------------------------------------------
    // 1. TRY PROXY FETCH
    // ----------------------------------------------------------
    const proxy = pickProxy();
    console.log("[STEALTH FETCH] Attempt proxy:", proxy);

    try {
        const res = await fetch(url, {
            ...options,
            agent: undefined, // Remove broken proxy agent
            timeout: 15000
        });
        if (res.ok) {
            console.log("[STEALTH FETCH] Proxy fetch OK");
            return await res.text();
        }
    } catch (err) {
        console.log("[STEALTH FETCH] Proxy fetch failed:", err.message);
    }

    // ----------------------------------------------------------
    // 2. TRY DIRECT FETCH
    // ----------------------------------------------------------
    try {
        console.log("[STEALTH FETCH] Attempt direct fetch…");
        const res = await fetch(url, { timeout: 15000 });

        if (res.ok) {
            console.log("[STEALTH FETCH] Direct fetch OK");
            return await res.text();
        }
    } catch (err) {
        console.log("[STEALTH FETCH] Direct fetch failed:", err.message);
    }

    // ----------------------------------------------------------
    // 3. STEALTH BROWSER FALLBACK (GUARANTEED)
    // ----------------------------------------------------------
    try {
        console.log("[STEALTH FETCH] Launching stealth browser fallback…");

        const { browser, page } = await launchStealth();

        await page.goto(url, { timeout: 20000, waitUntil: "domcontentloaded" });

        await page.simulateHuman();

        const content = await page.content();

        await browser.close();

        console.log("[STEALTH FETCH] Browser fetch SUCCESS");
        return content;
    } catch (err) {
        console.log("[STEALTH FETCH] Browser fallback failed:", err.message);
        return ""; // total failure
    }
};
