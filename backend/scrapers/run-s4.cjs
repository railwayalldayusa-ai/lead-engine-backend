/**
 * scrapers/run-s4.cjs
 * -----------------------------------------
 * SCALE PIPELINE — S4
 */

const craigslist = require("./craigslist/index.cjs");
const reddit = require("./reddit/index.cjs");
const dedupe = require("./utils/dedupe.cjs");

(async () => {
    console.log("[S4] Starting scale run…");

    const cities = [
        { city: "dallas", state: "TX" },
        { city: "fortworth", state: "TX" },
        { city: "plano", state: "TX" },
        { city: "mckinney", state: "TX" },
        { city: "arlington", state: "TX" },
        { city: "irving", state: "TX" },
        { city: "garland", state: "TX" },
        { city: "frisco", state: "TX" },
        { city: "denton", state: "TX" },
        { city: "mesquite", state: "TX" }
    ];

    let all = [];

    for (const city of cities) {
        try {
            const rows = await craigslist.scrape(city);
            console.log(`[Craigslist] ${city.city} inserted ${rows.length}`);
            all.push(...rows);
        } catch (e) {
            console.log(`[Craigslist] Skipped ${city.city}: ${e.message}`);
        }
    }

    try {
        const redditRows = await reddit.scrape({ keyword: "roof repair" });
        console.log(`[Reddit] Inserted ${redditRows.length}`);
        all.push(...redditRows);
    } catch (e) {
        console.log("[Reddit] Failed:", e.message);
    }

    const merged = await dedupe(all);
    console.log(`[Deduper] ${merged.length} merged`);

    console.log(`[S4] Inserted ${merged.length} leads`);
    console.log("[S4] COMPLETE");
})();
