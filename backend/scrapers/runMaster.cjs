/**
 * MASTER SCRAPER + ENRICH PIPELINE
 * Saves RAW + ENRICHED leads automatically.
 */

const masterScraper = require("./masterScraper.cjs");
const enrichEngine = require("./quality/enrichEngine.cjs");
const { saveEnriched } = require("./output/saveEnriched.cjs");
const fs = require("fs");
const path = require("path");
const logger = require("./utils/logger.cjs");

(async () => {
    const city = process.env.CITY || "Dallas TX";
    const category = process.env.CATEGORY || "roofing";

    logger.info("[MASTER-ENTRY] Running with:");
    logger.info("City: " + city);
    logger.info("Category: " + category);

    // 1. Run all scrapers
    const rawLeads = await masterScraper({ city, category });

    logger.info(`[MASTER] Raw leads collected: ${rawLeads.length}`);

    // 2. Enrich leads
    const enriched = enrichEngine(rawLeads);

    logger.info(`[MASTER] Enriched leads: ${enriched.length}`);

    // 3. Save RAW + ENRICHED
    const outFolder = path.join(__dirname, "output");
    if (!fs.existsSync(outFolder)) fs.mkdirSync(outFolder);

    const rawPath = path.join(
        outFolder,
        `raw_${new Date().toISOString().replace(/[:.]/g, "-")}.json`
    );

    fs.writeFileSync(rawPath, JSON.stringify(rawLeads, null, 2));

    const enrichedPath = saveEnriched(enriched);

    logger.info("[MASTER] Saved RAW leads ? " + rawPath);
    logger.info("[MASTER] Saved ENRICHED leads ? " + enrichedPath);

    logger.info("[MASTER-ENTRY] Completed.");
})();
