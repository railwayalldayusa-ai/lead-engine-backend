const db = require("./db.cjs");

console.log("?? Creating DB tables…");

db.exec(`
CREATE TABLE IF NOT EXISTS leads_raw (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source TEXT,
    title TEXT,
    description TEXT,
    city TEXT,
    state TEXT,
    url TEXT,
    keyword TEXT,
    contact_email TEXT,
    phone TEXT,
    scraped_at TEXT
);

CREATE TABLE IF NOT EXISTS leads_unique (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    raw_id INTEGER,
    hash TEXT UNIQUE,
    created_at TEXT
);

CREATE TABLE IF NOT EXISTS buyers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    business_name TEXT,
    email TEXT,
    phone TEXT,
    zipcode TEXT,
    radius INTEGER DEFAULT 25,
    active INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS deliveries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    buyer_id INTEGER,
    lead_id INTEGER,
    delivered_at TEXT,
    status TEXT
);
`);

console.log("? DB READY");
