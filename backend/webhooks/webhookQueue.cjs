/**
 * webhookQueue.cjs
 * Durable webhook queue with retries and dead-letter logic
 */

const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const dbPath = path.join(__dirname, "..", "db", "leads.db");

const db = new sqlite3.Database(dbPath);

module.exports.enqueue = function (buyerId, url, payload) {
    const stmt = `
        INSERT INTO webhook_queue (buyer_id, url, payload, attempts, status, created_at)
        VALUES (?, ?, ?, 0, 'pending', ?)
    `;
    db.run(stmt, [buyerId, url, JSON.stringify(payload), new Date().toISOString()]);
};

module.exports.nextPending = function () {
    return new Promise((resolve) => {
        db.get(
            `SELECT * FROM webhook_queue WHERE status='pending' ORDER BY id ASC LIMIT 1`,
            (err, row) => resolve(row || null)
        );
    });
};

module.exports.markSuccess = function (id) {
    db.run(`UPDATE webhook_queue SET status='sent', sent_at=? WHERE id=?`, [
        new Date().toISOString(),
        id
    ]);
};

module.exports.markRetry = function (id, attempts) {
    db.run(`UPDATE webhook_queue SET attempts=?, status='pending' WHERE id=?`, [
        attempts + 1,
        id
    ]);
};

module.exports.markDead = function (id) {
    db.run(`UPDATE webhook_queue SET status='dead', sent_at=? WHERE id=?`, [
        new Date().toISOString(),
        id
    ]);
};
