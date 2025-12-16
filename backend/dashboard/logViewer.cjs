/**
 * logViewer.cjs — Outreach log viewer
 */

const sqlite3 = require("sqlite3").verbose();
const dbPath = "C:\\projects\\lead-engine\\backend\\db\\leads.db";

function connect() {
    return new sqlite3.Database(dbPath);
}

module.exports.showLogs = async function () {
    console.clear();
    console.log("📄 Outreach Log\n");

    const db = connect();

    await new Promise(resolve => {
        db.all(
            `
            SELECT id, buyer_id, email, sent_at, summary
            FROM outreach_log
            ORDER BY sent_at DESC
            LIMIT 50
            `,
            [],
            (err, rows) => {
                if (err) return console.log("Error:", err.message);

                rows.forEach(r => {
                    console.log(`#${r.id} | Buyer ${r.buyer_id} | ${r.email}`);
                    console.log(`   ${r.summary}`);
                    console.log(`   Sent: ${r.sent_at}`);
                    console.log("----------------------------------------");
                });

                resolve();
            }
        );
    });

    db.close();
};

module.exports.showBuyers = async function () {
    console.clear();
    console.log("📘 Buyer Registry\n");

    const db = connect();

    await new Promise(resolve => {
        db.all(
            `
            SELECT * FROM buyers
            ORDER BY id DESC
            LIMIT 50
            `,
            [],
            (err, rows) => {
                if (err) return console.log("Error:", err.message);

                rows.forEach(r => {
                    console.log(`#${r.id}: ${r.email}  | ${r.phone}`);
                });

                resolve();
            }
        );
    });

    db.close();
};
