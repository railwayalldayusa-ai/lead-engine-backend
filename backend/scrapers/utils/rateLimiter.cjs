/**
 * RATE LIMITER
 * ------------------------------------------------------
 * Prevents hitting websites too fast.
 * All scrapers call this before firing requests.
 */

module.exports = function rateLimit(ms = 750) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
};
