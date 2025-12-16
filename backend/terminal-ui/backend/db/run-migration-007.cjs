const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const DB_PATH = path.join(__dirname, "leads.db");

const sql = `
ALTER TABLE leads ADD COLUMN locked INTEGER DEFAULT 0;
ALTER TABLE leads ADD COLUMN locked_by TEXT;
ALTER TABLE leads ADD COLUMN locked_at TEXT;
`;

const db = new sqlite3.Database(DB_PATH);

db.exec(sql, err => {
    if (err) {
        if (err.message.includes("duplicate column")) {
            console.log("Migration already applied. Skipping.");
        } else {
            console.error("Migration failed:", err.message);
        }
    } else {
        console.log("Migration 007 applied successfully.");
    }
    db.close();
});
