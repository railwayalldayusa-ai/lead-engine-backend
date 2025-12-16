/**
 * stealthRequest.cjs — PACK 6
 * Rotating proxies, UA spoofing, auto-retry, random delays.
 */

const fetch = require("node-fetch");
const HttpsProxyAgent = require("https-proxy-agent");
const proxies = require("./proxyList.cjs");
const userAgents = require("./userAgents.cjs");

function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

async function sleep(ms) {
    return new Promise(res => setTimeout(res, ms));
}

module.exports.stealthGet = async function stealthGet(url, attempt = 1) {
    const proxy = pick(proxies);
    const ua = pick(userAgents);

    const agent = new HttpsProxyAgent(proxy);

    console.log(`🌐 [Stealth] GET ${url} (try ${attempt}) via ${proxy}`);

    try {
        const res = await fetch(url, {
            agent,
            headers: {
                "User-Agent": ua,
                "Accept-Language": "en-US,en;q=0.9",
                "Accept": "text/html,application/json",
                "Connection": "keep-alive",
                "Referer": "https://google.com/"
            },
            timeout: 12000
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.text();

    } catch (err) {
        console.log(`⚠ Stealth GET failed: ${err.message}`);

        if (attempt < 4) {
            await sleep(500 + Math.random() * 1200);
            return module.exports.stealthGet(url, attempt + 1);
        }

        console.log("❌ Hard fail after retries.");
        return null;
    }
};
