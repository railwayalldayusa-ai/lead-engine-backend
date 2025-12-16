/**
 * PIPELINE WORKER
 * ----------------------------------------------------
 * Executes masterScraper for a queued job.
 */

const masterScraper = require("../masterScraper.cjs");

module.exports = {
    async process({ city, category }) {
        console.log("Worker Running:", city, category);
        return await masterScraper(city, category);
    }
};
