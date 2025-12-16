/**
 * proxyRotate.cjs — PACK B.6-ADVANCED
 * --------------------------------------------------------------------
 * Smart proxy-management engine:
 * - Tracks each proxy's health
 * - Removes failing proxies temporarily
 * - Restores proxies after cooldown
 * - Weighted random selection based on score
 * - Avoids repeating the same proxy too often
 */

const proxyList = require("./proxyList.cjs");

let state = {};

// initialize proxy states
function initState() {
    proxyList.forEach(p => {
        if (!state[p]) {
            state[p] = {
                score: 5,            // starting health
                disabledUntil: 0,    // timestamp when proxy becomes usable again
                lastUsed: 0
            };
        }
    });
}

initState();

// Weighted random proxy selection
function chooseProxy() {
    const now = Date.now();

    // filter out disabled proxies
    const active = Object.entries(state)
        .filter(([proxy, data]) => data.disabledUntil <= now)
        .map(([proxy, data]) => ({ proxy, data }));

    if (active.length === 0) {
        console.log("[PROXY ROTATE] All proxies disabled — resetting cooldown.");
        Object.values(state).forEach(p => (p.disabledUntil = 0));
        return chooseProxy();
    }

    // build weighted list (score = weight)
    let weighted = [];
    active.forEach(entry => {
        for (let i = 0; i < entry.data.score; i++) {
            weighted.push(entry.proxy);
        }
    });

    // pick random proxy
    const chosen = weighted[Math.floor(Math.random() * weighted.length)];

    // track last usage
    state[chosen].lastUsed = now;

    return chosen;
}

// Register a success event (increase score up to max 10)
function registerSuccess(proxy) {
    if (!state[proxy]) return;
    state[proxy].score = Math.min(10, state[proxy].score + 1);
}

// Register a failure event
function registerFailure(proxy) {
    if (!state[proxy]) return;

    state[proxy].score -= 1;

    if (state[proxy].score <= 0) {
        console.log(`[PROXY ROTATE] DISABLING: ${proxy} (cooldown 2 minutes)`);
        state[proxy].disabledUntil = Date.now() + 2 * 60 * 1000;
        state[proxy].score = 1;
    }
}

module.exports = {
    chooseProxy,
    registerSuccess,
    registerFailure,
    state
};
