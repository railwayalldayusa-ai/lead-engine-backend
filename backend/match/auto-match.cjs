/**
 * backend/match/auto-match.cjs
 * --------------------------------
 * Deterministic buyer ↔ lead matcher
 * - City match
 * - Highest urgency first
 * - Unlocked leads only
 */

const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(
  path.join(__dirname, "..", "db", "leads.db")
);

function run(limitPerBuyer = 10) {
  console.log("[MATCH] Auto-match starting");

  db.all("SELECT id, city FROM buyers", [], (err, buyers) => {
    if (err) throw err;

    let created = 0;
    let pending = buyers.length;

    if (!pending) {
      console.log("[MATCH] No buyers found");
      db.close();
      return;
    }

    buyers.forEach(buyer => {
      const cityLike = "%" + (buyer.city || "") + "%";

      db.all(
        `
        SELECT id
        FROM leads
        WHERE locked = 0
          AND city LIKE ?
        ORDER BY urgency DESC, created_at DESC
        LIMIT ?
        `,
        [cityLike, limitPerBuyer],
        (e, leads) => {
          if (e) throw e;

          leads.forEach(lead => {
            db.run(
              `
              INSERT OR IGNORE INTO buyer_leads
              (buyer_id, lead_id, status)
              VALUES (?, ?, 'matched')
              `,
              [buyer.id, lead.id],
              function () {
                if (this.changes) created++;
              }
            );
          });

          pending--;
          if (pending === 0) {
            setTimeout(() => {
              console.log("[MATCH] Pairs created:", created);
              db.close();
            }, 800);
          }
        }
      );
    });
  });
}

if (require.main === module) {
  run();
}

module.exports = run;
