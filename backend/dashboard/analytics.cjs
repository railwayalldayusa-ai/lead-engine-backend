/**
 * analytics.cjs — Outreach analytics
 */

const sqlite3 = require("sqlite3").verbose();
const dbPath = "C:\\projects\\lead-engine\\backend\\db\\leads.db";

function connect() {
    return new sqlite3.Database(dbPath);
}

module.exports.show7DayAnalytics = async function () {
    console.clear();
    console.log("📊 Outreach Overview (Last 7 Days)\n");

    const db = connect();

    await new Promise(resolve => {
        db.get(
            `
            SELECT COUNT(*) AS sent
            FROM outreach_log
            WHERE sent_at >= datetime('now','-7 days')
            `,
            [],
            (err, row) => {
                if (err) return console.log("Error:", err.message);

                console.log(`Emails Sent: ${row.sent}`);
                resolve();
            }
        );
    });

    await new Promise(resolve => {
        db.get(
            `
            SELECT COUNT(*) AS buyers
            FROM buyers
            `,
            [],
            (err, row) => {
                if (err) return console.log("Error:", err.message);

                console.log(`Registered Buyers: ${row.buyers}`);
                resolve();
            }
        );
    });

    db.close();
};
