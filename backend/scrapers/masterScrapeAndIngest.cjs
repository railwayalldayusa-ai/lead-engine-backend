/**
 * MASTER SCRAPE + INGEST
 * ----------------------------------------------------
 * Runs masterScraper, processes leads through pipeline,
 * dedupes, enriches, scores, and saves into DB.
 */

const masterScraper = require("./masterScraper.cjs");
const saveBatch = require("./pipeline/saveBatch.cjs");

module.exports = async function masterScrapeAndIngest(city, category) {
    console.log("--------------------------------------------------");
    console.log("?? FULL SCRAPER + INGESTION PIPELINE START");
    console.log("--------------------------------------------------");

    const raw = await masterScraper(city, category);

    console.log(`?? Raw leads collected: ${raw.length}`);
    console.log("?? Running pipeline + dedupe + DB insert...");

    const result = await saveBatch(raw);

    console.log("--------------------------------------------------");
    console.log(`?? Leads Saved: ${result.saved} / ${result.total}`);
    console.log("?? Pipeline Complete.");
    console.log("--------------------------------------------------");

    return result;
};
