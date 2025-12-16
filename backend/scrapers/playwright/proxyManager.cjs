"use strict";

const ProxyManager = require("../../proxy/proxyManager.cjs");
const config = require("../../config");

const manager = new ProxyManager(config);

/**
 * Attach ISP proxy to Playwright launch config.
 */
function attachProxyToLaunch(launchConfig = {}) {
  const proxy = manager.getNextProxy();

  console.log("?? Using proxy:", proxy.url);

  return {
    ...launchConfig,
    proxy: {
      server: proxy.url
    }
  };
}

module.exports = {
  attachProxyToLaunch
};
