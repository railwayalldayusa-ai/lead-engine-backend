const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const DB_PATH = path.join(__dirname, "../db/leads.db");

function deriveType(source = "") {
    const s = source.toLowerCase();
    if (s.includes("reddit") || s.includes("forum") || s.includes("social")) {
        return "seeker";
    }
    return "provider";
}

function deriveCategory(row) {
    // Try to infer category from description if missing
    const text = (row.description || "").toLowerCase();
    if (text.includes("insurance")) return "Insurance";
    if (text.includes("roof")) return "Roofing";
    if (text.includes("hail")) return "Storm Damage";
    return "General";
}

async function loadLeads() {
    return new Promise((resolve, reject) => {
        const db = new sqlite3.Database(DB_PATH, sqlite3.OPEN_READONLY, err => {
            if (err) return reject(err);
        });

        // 1. Inspect schema
        db.all("PRAGMA table_info(leads);", [], (err, cols) => {
            if (err) {
                db.close();
                return reject(err);
            }

            const colNames = cols.map(c => c.name);

            // 2. Only select columns that actually exist
            const wanted = [
                "id",
                "source",
                "city",
                "description",
                "urgency",
                "url",
                "locked"
            ];

            const selectCols = wanted.filter(c => colNames.includes(c));

            const sql = `
                SELECT ${selectCols.join(", ")}
                FROM leads
                ORDER BY urgency DESC
            `;

            // 3. Run safe query
            db.all(sql, [], (err, rows) => {
                db.close();
                if (err) return reject(err);

                const normalized = (rows || []).map(r => ({
                    id: r.id,
                    source: r.source || "unknown",
                    city: r.city || "",
                    description: r.description || "",
                    urgency: r.urgency || 0,
                    url: r.url || null,
                    locked: r.locked || 0,
                    type: deriveType(r.source),
                    category: deriveCategory(r)
                }));

                resolve(normalized);
            });
        });
    });
}

module.exports = { loadLeads };
