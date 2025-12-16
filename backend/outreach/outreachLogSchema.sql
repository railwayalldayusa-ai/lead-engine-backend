CREATE TABLE IF NOT EXISTS outreach_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    buyer_id INTEGER,
    email TEXT,
    sent_at TEXT,
    summary TEXT
);
