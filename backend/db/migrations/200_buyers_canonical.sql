/**
 * db/migrations/200_buyers_canonical.sql
 * -------------------------------------
 * Canonical buyers table (FINAL)
 */

DROP TABLE IF EXISTS buyers;

CREATE TABLE buyers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  business_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  city TEXT,
  source TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_buyers_email ON buyers(email);
CREATE INDEX idx_buyers_city ON buyers(city);
