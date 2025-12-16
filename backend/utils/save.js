const fs = require("fs");
const path = require("path");

const OUTPUT_DIR = path.join(__dirname, "..");

function saveJSON(name, data) {
    const filename = `${name}.json`;
    const filepath = path.join(OUTPUT_DIR, filename);
    fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
    return filename;
}

function saveCSV(name, rows) {
    const filename = `${name}.csv`;
    const filepath = path.join(OUTPUT_DIR, filename);

    const keys = Object.keys(rows[0] || {});
    const csv = [
        keys.join(","),
        ...rows.map(r => keys.map(k => `"${(r[k] ?? "").toString().replace(/"/g, '""')}"`).join(","))
    ].join("\n");

    fs.writeFileSync(filepath, csv);
    return filename;
}

function cleanup(keep = 5) {
    const files = fs.readdirSync(OUTPUT_DIR)
        .filter(f => f.endsWith(".json") || f.endsWith(".csv"))
        .map(f => ({
            name: f,
            time: fs.statSync(path.join(OUTPUT_DIR, f)).mtime.getTime()
        }))
        .sort((a, b) => b.time - a.time);

    for (let i = keep; i < files.length; i++) {
        fs.unlinkSync(path.join(OUTPUT_DIR, files[i].name));
    }
}

module.exports = { saveJSON, saveCSV, cleanup };
