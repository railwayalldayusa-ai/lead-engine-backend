/**
 * proxyFetch.cjs — Fetch wrapper with hybrid proxy fallback.
 */
const fetch = require("node-fetch");
const { HttpsProxyAgent } = require("https-proxy-agent");
const { getISPProxy, getResidentialProxy } = require("./proxyManager.cjs");

module.exports.proxyFetch = async function (url, options = {}) {
    let lastError = null;

    // 1) Try ISP proxy first
    const isp = getISPProxy();
    try {
        const agent = new HttpsProxyAgent(isp.url);
        const res = await fetch(url, { ...options, agent });
        if (res.ok) return res;
        lastError = new Error(`ISP failed with status ${res.status}`);
    } catch (err) {
        lastError = err;
    }

    console.log(`[HYBRID] ISP failed. Switching to residential...`);

    // 2) Try Residential rotating proxy
    const resProxy = getResidentialProxy();
    try {
        const agent = new HttpsProxyAgent(resProxy.url);
        const res = await fetch(url, { ...options, agent });
        if (res.ok) return res;
        lastError = new Error(`Residential failed with status ${res.status}`);
    } catch (err) {
        lastError = err;
    }

    console.log(`[HYBRID] All proxies failed for URL: ${url}`);
    throw lastError;
};
