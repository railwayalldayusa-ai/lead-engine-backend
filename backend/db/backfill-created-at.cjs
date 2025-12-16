const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("leads.db");

db.run(
    "UPDATE leads SET created_at = CASE WHEN locked_at IS NOT NULL THEN locked_at ELSE datetime('now') END WHERE created_at IS NULL",
    function (err) {
        if (err) {
            console.error("Migration failed:", err);
            process.exit(1);
        }
        console.log("Rows updated:", this.changes);
        db.close();
    }
);
