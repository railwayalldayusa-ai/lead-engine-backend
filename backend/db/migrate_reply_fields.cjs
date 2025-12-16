const db = require("./database.cjs")._db;

function addColumn(name, type) {
    db.run(`ALTER TABLE leads ADD COLUMN ${name} ${type}`, (err) => {
        if (err && !err.message.includes("duplicate column")) {
            console.error("Error adding column", name, err.message);
        } else {
            console.log(`Column ${name} OK`);
        }
    });
}

addColumn("last_emailed_at", "INTEGER");
addColumn("replied", "INTEGER DEFAULT 0");
