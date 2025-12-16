const db = require("../db/db.cjs");
const hashLead = require("./hashLead.cjs");

module.exports.saveLead = function saveLead(lead) {
    const hash = hashLead(lead);

    const exists = db.query("SELECT id FROM leads_unique WHERE hash = ?").get(hash);
    if (exists) return;

    const insert = db.query(`
        INSERT INTO leads_raw
        (source, title, description, city, state, url, keyword, contact_email, phone, scraped_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = insert.run(
        lead.source,
        lead.title,
        lead.description,
        lead.city,
        lead.state,
        lead.url,
        lead.keyword,
        lead.contact_email,
        lead.phone,
        lead.scraped_at
    );

    const raw_id = result.lastInsertRowid;

    db.query("INSERT INTO leads_unique (raw_id, hash, created_at) VALUES (?, ?, ?)").run(
        raw_id,
        hash,
        new Date().toISOString()
    );
};
