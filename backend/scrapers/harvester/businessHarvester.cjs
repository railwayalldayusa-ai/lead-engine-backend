/**
 * BUSINESS HARVESTER
 * ------------------------------------------------
 * Extracts potential business names from:
 *   - titles
 *   - headers
 *   - directories
 */

module.exports = function businessHarvester(text = "") {
    const lines = text.split("\n");

    return lines
        .map(l => l.trim())
        .filter(l =>
            /^[A-Z][A-Za-z0-9 &,'".-]{3,}/.test(l) &&
            !l.match(/(review|rating|search|login)/i)
        )
        .slice(0, 10);
};
