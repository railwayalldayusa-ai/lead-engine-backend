const db = require("../db/db.cjs");

db.prepare(`
    INSERT INTO buyers (email, business_name, active)
    VALUES (?, ?, 1)
`).run("testbuyer@example.com", "Dallas Roofing Pros");

console.log("Test buyer added!");
