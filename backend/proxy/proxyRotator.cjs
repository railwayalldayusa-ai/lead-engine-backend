/**
 * proxyRotator.cjs
 * Picks a random proxy from proxyList.
 */

const proxies = require("./proxyList.cjs");

module.exports.getRandomProxy = function () {
    if (!proxies || proxies.length === 0) return null;
    const proxy = proxies[Math.floor(Math.random() * proxies.length)];
    return proxy;
};
