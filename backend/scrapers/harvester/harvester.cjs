/**
 * harvester.cjs — FULL PATCH
 * ---------------------------------------------------------
 * Adds Yelp scraping into main pipeline.
 */

const googleScraper = require("../sources/google.cjs");
const braveScraper = require("../sources/brave.cjs");
const bingScraper = require("../sources/bing.cjs");
const yelpScraper = require("../sources/yelp.cjs");

const batchRunner = require("./batchRunner.cjs");
const jobState = require("./jobState.cjs");

const DEFAULT_CITIES = [
    "Dallas TX",
    "McKinney TX",
    "Plano TX",
    "Fort Worth TX",
    "Houston TX",
    "San Antonio TX",
    "Austin TX"
];

const PAGES = 3;

async function paginate(scraper, name, city) {
    let all = [];
    for (let i = 0; i < PAGES; i++) {
        console.log(`${name} page ${i + 1}`);
        const results = await scraper(city);
        all = all.concat(results);
    }
    return all;
}

module.exports = async function harvester() {
    console.log("🚀 Massive Harvester Starting");

    let state = jobState.load() || {
        cityIndex: 0,
        totalSaved: 0
    };

    for (let i = state.cityIndex; i < DEFAULT_CITIES.length; i++) {
        const city = DEFAULT_CITIES[i];
        console.log("\nCity Sweep:", city);

        const g = await paginate(googleScraper, "Google", city);
        const b = await paginate(braveScraper, "Brave", city);
        const n = await paginate(bingScraper, "Bing", city);
        const y = await yelpScraper(city);   // <--- ADDED

        const rawCombined = [].concat(g, b, n, y);

        console.log("Raw leads:", rawCombined.length);

        const savedCount = await batchRunner(rawCombined);
        state.totalSaved += savedCount;

        state.cityIndex = i + 1;
        jobState.save(state);

        console.log("Saved so far:", state.totalSaved);
    }

    console.log("✅ Harvester Complete");
    jobState.clear();
};
