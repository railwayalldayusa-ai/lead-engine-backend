/**
 * canonical-lock-leads.cjs
 * -------------------------------------------------
 * SQLite-safe canonical schema lock
 * Safe to re-run forever
 */

const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const DB_PATH = path.join(__dirname, "leads.db");

const CANONICAL_COLUMNS = {
    id: "INTEGER PRIMARY KEY",
    source: "TEXT",
    city: "TEXT",
    category: "TEXT",
    description: "TEXT",
    urgency: "INTEGER DEFAULT 0",
    url: "TEXT",

    // business logic
    type: "TEXT DEFAULT 'seeker'",
    locked: "INTEGER DEFAULT 0",
    locked_by: "TEXT",
    locked_at: "TEXT",

    // pricing
    price_cents: "INTEGER DEFAULT 0",
    currency: "TEXT DEFAULT 'usd'",

    // audit (handled specially)
    created_at: "TEXT"
};

const db = new sqlite3.Database(DB_PATH);

function getExistingColumns() {
    return new Promise((resolve, reject) => {
        db.all(`PRAGMA table_info(leads);`, (err, rows) => {
            if (err) reject(err);
            else resolve(rows.map(r => r.name));
        });
    });
}

(async () => {
    console.log("?? Locking canonical leads schema (SQLite-safe)...");

    const existing = await getExistingColumns();

    for (const [column, definition] of Object.entries(CANONICAL_COLUMNS)) {
        if (!existing.includes(column)) {
            console.log("? Adding column:", column);
            await new Promise((res, rej) =>
                db.exec(
                    `ALTER TABLE leads ADD COLUMN ${column} ${definition};`,
                    err => err ? rej(err) : res()
                )
            );
        } else {
            console.log("? Column exists:", column);
        }
    }

    // Backfill created_at safely
    if (existing.includes("created_at")) {
        console.log("?? Backfilling created_at where NULL...");
        await new Promise((res, rej) =>
            db.exec(
                `UPDATE leads SET created_at = datetime('now') WHERE created_at IS NULL;`,
                err => err ? rej(err) : res()
            )
        );
    }

    console.log("? Leads schema locked (final).");
    db.close();
})();
