const db = require("./db.cjs");

db.exec(`
CREATE TABLE IF NOT EXISTS business_raw (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source TEXT,
    business_name TEXT,
    address TEXT,
    website TEXT,
    phone TEXT,
    rating TEXT,
    review_count TEXT,
    category TEXT,
    city TEXT,
    emails TEXT,
    scraped_at TEXT
);

CREATE TABLE IF NOT EXISTS business_unique (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    hash TEXT UNIQUE,
    created_at TEXT
);
`);

console.log("Business tables added.");
