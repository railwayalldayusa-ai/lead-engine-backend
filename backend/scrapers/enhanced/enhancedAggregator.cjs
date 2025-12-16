/**
 * ENHANCED AGGREGATOR
 * ---------------------------------------------------------
 * Combines:
 *   - enhanced Google
 *   - enhanced Brave
 *   - enhanced Bing (optional)
 *   - Yelp enrichment
 */

const enhancedGoogle = require("./enhancedGoogle.cjs");
const enhancedBrave = require("./enhancedBrave.cjs");

module.exports = async function enhancedAggregator(city, category) {
    console.log("? Enhanced Aggregator Running…");

    const g = await enhancedGoogle(city, category);
    const b = await enhancedBrave(city, category);

    const all = [...g, ...b];

    console.log("? Enhanced total:", all.length);

    return all;
};
