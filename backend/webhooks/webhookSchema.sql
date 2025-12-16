CREATE TABLE IF NOT EXISTS webhook_queue (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    buyer_id INTEGER,
    url TEXT,
    payload TEXT,
    attempts INTEGER DEFAULT 0,
    status TEXT,
    created_at TEXT,
    sent_at TEXT
);

CREATE TABLE IF NOT EXISTS webhook_subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    buyer_id INTEGER,
    url TEXT
);
