/**
 * SUPERVISOR
 * ------------------------------------------------------
 * Runs the entire scraping pipeline on a schedule or
 * watchdog monitor.
 */

const orchestrator = require("./orchestrator.cjs");
const saveProcessed = require("../pipeline/saveProcessed.cjs");

module.exports = async function supervisor(config) {
    console.log("?? Supervisor running…");

    const jobs = config.jobs || [];
    const outFile = config.output || "./scraper_output.json";

    const results = await orchestrator(jobs);

    saveProcessed(results, outFile);

    return results;
};
