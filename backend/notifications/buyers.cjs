/**
 * buyers.cjs
 * ---------------------------------------------------------
 * Stores roofing lead buyers in a local JSON file.
 */

const fs = require("fs");
const path = require("path");

const FILE = path.join(__dirname, "buyers.json");

function load() {
    try {
        if (!fs.existsSync(FILE)) return [];
        return JSON.parse(fs.readFileSync(FILE, "utf8"));
    } catch (err) {
        console.log("❌ buyers.json corrupted, resetting.");
        return [];
    }
}

function save(list) {
    fs.writeFileSync(FILE, JSON.stringify(list, null, 2));
}

module.exports = { load, save };
