const proxies = require("../config/proxies");

let index = 0;

/**
 * Returns the next proxy in round-robin order.
 * Proxies are already fully encoded and safe.
 */
function getNextProxy() {
  if (!proxies.length) {
    return null;
  }

  const proxy = proxies[index % proxies.length];
  index++;
  return proxy;
}

/**
 * Axios-compatible proxy config
 */
function getAxiosProxyConfig() {
  const proxyUrl = getNextProxy();
  if (!proxyUrl) return null;

  const parsed = new URL(proxyUrl);

  return {
    protocol: parsed.protocol.replace(":", ""),
    host: parsed.hostname,
    port: Number(parsed.port),
    auth: {
      username: decodeURIComponent(parsed.username),
      password: decodeURIComponent(parsed.password)
    }
  };
}

module.exports = {
  getNextProxy,
  getAxiosProxyConfig
};
