/**
 * monitor.cjs
 * ----------------------------------------------------------------
 * Centralized health log used by ALL systems.
 * Writes JSON to status.json and auto-rotates if larger than 1 MB.
 */

const fs = require("fs");
const path = require("path");

const logFile = path.join(__dirname, "status.json");
const MAX_SIZE = 1_000_000; // 1 MB

function rotateIfNeeded() {
    if (fs.existsSync(logFile)) {
        const size = fs.statSync(logFile).size;
        if (size > MAX_SIZE) {
            const backup = logFile + ".bak-" + Date.now();
            fs.copyFileSync(logFile, backup);
            fs.writeFileSync(logFile, "{}");
        }
    }
}

module.exports.updateStatus = function (serviceName, status) {
    rotateIfNeeded();

    let data = {};
    if (fs.existsSync(logFile)) {
        data = JSON.parse(fs.readFileSync(logFile, "utf8"));
    }

    data[serviceName] = {
        status,
        timestamp: new Date().toISOString()
    };

    fs.writeFileSync(logFile, JSON.stringify(data, null, 2));
};
