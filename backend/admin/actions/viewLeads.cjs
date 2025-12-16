const db = require("../../db/database.cjs");

module.exports = async function viewLeads() {
    console.log("\n?? LATEST LEADS:");

    db.all("SELECT * FROM leads ORDER BY id DESC LIMIT 20", (err, rows) => {
        if (err) {
            console.log("? Error loading leads:", err.message);
            return;
        }

        rows.forEach((row) => {
            console.log(`- ID ${row.id} | ${row.city} ${row.zipcode}`);
            console.log(`  Desc: ${row.description}`);
            console.log(`  Urgency: ${row.urgency}%`);
            console.log(`  Source: ${row.source}`);
            console.log(`  Emailed: ${row.emailed}`);
            console.log("");
        });
    });
};
