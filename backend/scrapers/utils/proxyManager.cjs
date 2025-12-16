"use strict";

const ProxyManager = require("../../proxy/proxyManager.cjs");
const config = require("../../config");

const manager = new ProxyManager(config);

module.exports = {
  getNextProxy() {
    const proxy = manager.getNextProxy();
    console.log("?? Using proxy:", proxy.url);
    return proxy;
  }
};
