/**
 * INGEST FROM SCRAPER (LOW-LEVEL)
 * -------------------------------------------------
 * Converts one scraper's results into pipeline-ready
 * leads and inserts them into DB.
 */

const saveBatch = require("./saveBatch.cjs");

module.exports = async function ingestFromScraper(rawLeads = []) {
    return await saveBatch(rawLeads);
};
