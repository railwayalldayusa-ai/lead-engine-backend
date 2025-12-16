/**
 * fixSchema.cjs
 * -------------------------------------------------------
 * Permanently repairs the leads table by adding missing
 * columns: city, state, keyword — without deleting data.
 */

const sqlite3 = require("sqlite3").verbose();
const path = require("path");

console.log("🔧 Starting DB schema fix...");

const dbPath = path.join(__dirname, "leads.db");
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    console.log("📌 DB:", dbPath);

    const columns = [
        { name: "city", type: "TEXT" },
        { name: "state", type: "TEXT" },
        { name: "keyword", type: "TEXT" }
    ];

    columns.forEach(col => {
        db.run(
            `ALTER TABLE leads ADD COLUMN ${col.name} ${col.type};`,
            err => {
                if (err) {
                    console.log(`⚠️ Column '${col.name}' already exists or failed: ${err.message}`);
                } else {
                    console.log(`➕ Added column: ${col.name}`);
                }
            }
        );
    });
});

db.close(() => console.log("✅ Schema fix complete."));
