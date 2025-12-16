/**
 * STATS REPORTER
 * -------------------------------------------------
 * Generates readable output for scraper statistics.
 */

const fs = require("fs");
const path = require("path");

module.exports = function statsReporter() {
    try {
        const file = path.join(__dirname, "stats.json");
        const data = JSON.parse(fs.readFileSync(file, "utf8"));

        console.log("===== SCRAPER STATISTICS =====");

        for (const [scraper, stats] of Object.entries(data.scrapers)) {
            console.log(
                `${scraper}: ${stats.runs} runs | ${stats.leads} leads collected`
            );
        }

        console.log("================================");
        return data;
    } catch (err) {
        console.log("No stats available yet.");
        return {};
    }
};
