/**
 * benchmark.cjs
 * Tracks system performance for optimization.
 */

const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "bench.json");

module.exports.saveBench = function (entry) {
    let data = [];
    if (fs.existsSync(file)) {
        data = JSON.parse(fs.readFileSync(file));
    }

    data.push({ ...entry, time: Date.now() });

    fs.writeFileSync(file, JSON.stringify(data, null, 2));
};
