/**
 * LEAD MANAGER
 * -----------------------------------------------------
 * Single API for anything needing lead ingestion.
 */

const masterScrapeAndIngest = require("./masterScrapeAndIngest.cjs");

module.exports = {
    async run(city, category) {
        return masterScrapeAndIngest(city, category);
    }
};
