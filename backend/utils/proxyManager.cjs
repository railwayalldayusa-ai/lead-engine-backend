/**
 * PROXY MANAGER — BYPASS MODE
 * Playwright runs DIRECT.
 * No proxies. No disabling. No side effects.
 */

function attachProxyToLaunch(launchConfig = {}) {
  return launchConfig;
}

function getNextProxy() {
  return null;
}

module.exports = {
  attachProxyToLaunch,
  getNextProxy
};
