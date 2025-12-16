const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const branding = require("../config/branding.cjs");

const dbPath = path.join(__dirname, "leads.db");

console.log(`?? SQLite using DB: ${dbPath}`);
console.log(`?? ${branding.companyName} — Initializing database...`);

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("? SQLite Connection Error:", err.message);
    } else {
        console.log(`? SQLite connected for ${branding.companyName}`);
    }
});

// Improve concurrency
db.serialize(() => {
    db.run("PRAGMA journal_mode = WAL;");
    db.run("PRAGMA busy_timeout = 5000;");
    db.run("PRAGMA synchronous = NORMAL;");
});

// PROMISE WRAPPERS
function all(query, params = []) {
    return new Promise((resolve, reject) => {
        db.all(query, params, (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
        });
    });
}

function run(query, params = []) {
    return new Promise((resolve, reject) => {
        db.run(query, params, function (err) {
            if (err) reject(err);
            else resolve(this);
        });
    });
}

module.exports = {
    all,
    run,
    _db: db
};
