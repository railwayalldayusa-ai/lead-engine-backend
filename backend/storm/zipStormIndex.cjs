/**
 * zipStormIndex.cjs
 * -------------------------------------------------------------------
 * Keeps a memory map of storm-risk indexes for ZIPs.
 * Updated by stormMaster.cjs automatically.
 */

const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "zipStormIndex.json");

module.exports.loadIndex = function () {
    try {
        if (!fs.existsSync(file)) return {};
        return JSON.parse(fs.readFileSync(file, "utf8"));
    } catch {
        return {};
    }
};

module.exports.saveIndex = function (data) {
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
};
