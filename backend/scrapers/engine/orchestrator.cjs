/**
 * ORCHESTRATOR
 * ------------------------------------------------------
 * Handles:
 *   - multiple cities
 *   - multiple categories
 *   - parallel scrape processes
 */

const scrapeEngine = require("./scrapeEngine.cjs");

module.exports = async function orchestrator(jobs = []) {
    const results = [];

    for (const job of jobs) {
        const { city, category } = job;
        console.log("?? Orchestrator job:", city, category);

        const out = await scrapeEngine(city, category);
        results.push(...out);
    }

    return results;
};
