/**
 * proxyAgent.cjs
 * ---------------------------------------------------------
 * Provides a valid ProxyAgent for global fetch.
 * Uses the WHATWG fetch-compatible `ProxyAgent`.
 */

const { ProxyAgent } = require("proxy-agent");

module.exports = function buildProxyAgent(proxyUrl) {
    if (!proxyUrl) return null;
    try {
        return new ProxyAgent(proxyUrl);
    } catch (err) {
        console.log("[PROXY AGENT ERROR]", err.message);
        return null;
    }
};
