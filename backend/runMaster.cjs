/**
 * MASTER ENTRY POINT
 * ------------------------------------------------------------
 * Loads environment config, runs masterScraper, prints summary.
 */

require("dotenv").config();

const masterScraper = require("./scrapers/masterScraper.cjs");
const logger = require("./utils/logger.cjs");

(async () => {
    const city = process.env.CITY || "Dallas TX";
    const category = process.env.CATEGORY || "roofing";

    logger.info("[MASTER-ENTRY] Running with:");
    logger.info("City: " + city);
    logger.info("Category: " + category);

    const results = await masterScraper(city, category);

    logger.info(`[MASTER-ENTRY] Completed. Total Leads: ${results.length}`);
})();
