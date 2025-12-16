/**
 * schema.cjs
 * ---------------------------------------------------------
 * Ensures the leads table exists with the correct structure.
 */

const db = require("./connect.cjs");

module.exports = function initSchema() {
    return new Promise((resolve, reject) => {
        db.serialize(() => {
            db.run(`
                CREATE TABLE IF NOT EXISTS leads (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    google_id TEXT,
                    business_name TEXT,
                    phone TEXT,
                    website TEXT,
                    address TEXT,
                    city TEXT,
                    category TEXT,
                    description TEXT,
                    urgency INTEGER,
                    source TEXT,
                    raw_json TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            `, (err) => {
                if (err) return reject(err);
                console.log("✅ Schema ready.");
                resolve();
            });
        });
    });
};
