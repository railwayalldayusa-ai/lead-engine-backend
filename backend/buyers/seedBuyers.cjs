const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const branding = require("../config/branding.cjs");

const dbPath = path.join(__dirname, "..", "db", "leads.db");

console.log(`?? SQLite using DB: ${dbPath}`);
console.log(`?? Seeding buyers for ${branding.companyName}...`);

const db = new sqlite3.Database(dbPath);

const buyers = [
    { email: "leads@dallasroofpros.com" },
    { email: "info@stormfix.com" },
    { email: "quotes@roofguard.com" }
];

db.serialize(() => {
    db.run(
        "CREATE TABLE IF NOT EXISTS buyers (id INTEGER PRIMARY KEY AUTOINCREMENT, email TEXT UNIQUE)"
    );

    buyers.forEach((buyer) => {
        db.run(
            "INSERT OR IGNORE INTO buyers (email) VALUES (?)",
            [buyer.email],
            (err) => {
                if (err) {
                    console.log(`? Error adding buyer ${buyer.email}:`, err.message);
                } else {
                    console.log(`?? Added buyer: ${buyer.email}`);
                }
            }
        );
    });
});

db.close(() => {
    console.log(`?? SEED COMPLETE — ${branding.companyName}`);
});
