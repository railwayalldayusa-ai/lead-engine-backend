/**
 * connect.cjs
 * ---------------------------------------------------------
 * Central SQLite connection used across the entire system.
 */

const path = require("path");
const sqlite3 = require("sqlite3").verbose();

// 🔥 *** THE ONLY CORRECT PATH (UNIFIED DB) ***
const DB_PATH = path.join(__dirname, "leads.db");

console.log("💾 SQLite using DB:", DB_PATH);

const db = new sqlite3.Database(DB_PATH, err => {
    if (err) console.log("❌ DB Connection Error:", err.message);
    else console.log("✅ SQLite connected:", DB_PATH);
});

// Export
module.exports = db;
