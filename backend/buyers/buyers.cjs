/**
 * buyers.cjs
 * ---------------------------------------------------------
 * Loads and saves buyer records.
 */

const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "buyers.json");

function load() {
    if (!fs.existsSync(FILE)) return [];
    try {
        return JSON.parse(fs.readFileSync(FILE, "utf8"));
    } catch {
        return [];
    }
}

function save(list) {
    fs.writeFileSync(FILE, JSON.stringify(list, null, 2));
}

module.exports = { load, save };
