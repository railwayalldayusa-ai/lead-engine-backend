/**
 * deliveryDashboard.cjs
 * Shows webhook queue status
 */

const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const dbPath = path.join(__dirname, "..", "db", "leads.db");

const db = new sqlite3.Database(dbPath);

module.exports.show = function () {
    db.all(`SELECT * FROM webhook_queue ORDER BY id DESC LIMIT 50`, (err, rows) => {
        console.log("=== WEBHOOK QUEUE ===");
        console.table(rows || []);
    });
};
