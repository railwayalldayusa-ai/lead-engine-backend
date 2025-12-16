const fs = require("fs");
const path = require("path");

function ts() {
    return new Date().toISOString().replace(/[:.]/g, "-");
}

exports.saveRawLeads = function(rawArr) {
    const dir = path.join(__dirname, "output", "raw");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    const file = path.join(dir, `raw_${ts()}.json`);
    fs.writeFileSync(file, JSON.stringify(rawArr, null, 2));
    return file;
};

exports.saveSellableLeads = function(arr) {
    const dir = path.join(__dirname, "output", "sellable");
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    const file = path.join(dir, `sellable_${ts()}.json`);
    fs.writeFileSync(file, JSON.stringify(arr, null, 2));
    return file;
};
