/**
 * 009_webhook_events.sql
 * -----------------------------------------
 * Stores processed Stripe event IDs
 * Ensures idempotent webhook handling
 */

CREATE TABLE IF NOT EXISTS webhook_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_id TEXT NOT NULL UNIQUE,
    type TEXT NOT NULL,
    created_at TEXT DEFAULT (datetime('now'))
);
