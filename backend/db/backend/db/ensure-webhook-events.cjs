/**
 * backend/db/ensure-webhook-events.cjs
 * -------------------------------------------------
 * Stores processed Stripe event IDs for idempotency
 */

const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(path.join(__dirname, "leads.db"));

db.exec(`
  CREATE TABLE IF NOT EXISTS stripe_events (
    id TEXT PRIMARY KEY,
    processed_at TEXT DEFAULT CURRENT_TIMESTAMP
  );
`, err => {
  if (err) throw err;
  console.log("✓ stripe_events table ready");
  db.close();
});
