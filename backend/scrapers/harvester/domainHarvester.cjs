/**
 * DOMAIN HARVESTER
 * ----------------------------------------------
 * Finds any possible website URLs inside text.
 */

module.exports = function domainHarvester(text = "") {
    const regex = /\b(https?:\/\/[^\s"<>()]+)\b/gi;
    const matches = text.match(regex) || [];
    return [...new Set(matches)];
};
