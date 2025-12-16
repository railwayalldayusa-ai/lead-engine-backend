/**
 * UNIVERSAL LEAD SAVER
 * ---------------------------------------------------
 * Saves all scraped results into a timestamped JSON file.
 * Works for all scrapers automatically.
 */

const fs = require("fs");
const path = require("path");

function saveLeads(leads, label = "leads") {
    try {
        const dir = path.join(__dirname, "..", "scrapers", "output");
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        const filename = path.join(
            dir,
            label + "_" + new Date().toISOString().replace(/[:.]/g, "-") + ".json"
        );

        fs.writeFileSync(filename, JSON.stringify(leads, null, 2));

        return filename;

    } catch (err) {
        console.error("[SAVE-LEADS] Failed:", err.message);
        return null;
    }
}

module.exports = { saveLeads };
