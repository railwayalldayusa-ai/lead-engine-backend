/**
 * saveRaw.cjs
 * ------------------------------------------------------
 * Utility to save raw HTML or JSON results from scrapers.
 * Helps inspect scraper output for debugging or training.
 */

const fs = require("fs");
const path = require("path");

module.exports = function saveRaw(name, data) {
    try {
        const folder = path.join(__dirname, "../../raw");
        if (!fs.existsSync(folder)) fs.mkdirSync(folder);

        const file = path.join(
            folder,
            `${name}-${Date.now()}.json`
        );

        fs.writeFileSync(file, JSON.stringify(data, null, 2));

        console.log(`?? Saved raw output: ${file}`);
        return file;
    } catch (err) {
        console.error("? saveRaw error:", err.message);
        return null;
    }
};
