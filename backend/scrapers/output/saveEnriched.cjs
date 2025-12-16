/**
 * SAVE ENRICHED LEADS
 * ----------------------------------------------------
 * Writes each enriched lead batch to:
 *   /scrapers/output/enriched/scrape_TIMESTAMP.json
 */

const fs = require("fs");
const path = require("path");

module.exports.saveEnriched = function saveEnriched(leads) {
    const folder = path.join(__dirname, "enriched");

    if (!fs.existsSync(folder)) {
        fs.mkdirSync(folder, { recursive: true });
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `enriched_${timestamp}.json`;
    const fullPath = path.join(folder, filename);

    fs.writeFileSync(fullPath, JSON.stringify(leads, null, 2));

    return fullPath;
};
