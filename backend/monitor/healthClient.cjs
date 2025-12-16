/**
 * healthClient.cjs
 * ----------------------------------------------------------------
 * Simple wrapper so ANY script can update system health.
 */

const { updateStatus } = require("./monitor.cjs");

module.exports.health = {
    ok: (name) => updateStatus(name, "OK"),
    warn: (name) => updateStatus(name, "WARN"),
    error: (name, msg = "") =>
        updateStatus(name, "ERROR: " + msg)
};
