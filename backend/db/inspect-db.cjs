const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(path.join(__dirname, "leads.db"));

db.all("PRAGMA table_info(leads);", [], (err, rows) => {
    if (err) throw err;
    console.table(rows.map(r => r.name));
    db.close();
});
