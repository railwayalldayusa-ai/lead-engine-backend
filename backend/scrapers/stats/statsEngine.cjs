/**
 * STATS ENGINE
 * -------------------------------------------------
 * Aggregates scraper performance and lead analytics.
 */

const fs = require("fs");
const path = require("path");

module.exports = function statsEngine() {
    return {
        recordScraperRun(scraper, count) {
            const file = path.join(__dirname, "stats.json");
            let data = {};

            try {
                data = JSON.parse(fs.readFileSync(file, "utf8"));
            } catch (_) {}

            if (!data.scrapers) data.scrapers = {};
            if (!data.scrapers[scraper]) data.scrapers[scraper] = { runs: 0, leads: 0 };

            data.scrapers[scraper].runs += 1;
            data.scrapers[scraper].leads += count;

            fs.writeFileSync(file, JSON.stringify(data, null, 2));
        }
    };
};
