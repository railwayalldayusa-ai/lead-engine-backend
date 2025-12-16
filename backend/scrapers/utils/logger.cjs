/**
 * SIMPLE LOGGER
 * ------------------------------------------------------
 * Provides consistent log formatting across all scrapers.
 */

function timestamp() {
    return new Date().toISOString();
}

module.exports = {
    info:  (...msg) => console.log(`[INFO  ${timestamp()}]`, ...msg),
    warn:  (...msg) => console.warn(`[WARN  ${timestamp()}]`, ...msg),
    error: (...msg) => console.error(`[ERROR ${timestamp()}]`, ...msg),
    debug: (...msg) => console.log(`[DEBUG ${timestamp()}]`, ...msg)
};
