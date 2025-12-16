const Database = require("better-sqlite3");
const deliverLeadController = require("../engine/delivery/deliverLead.cjs");
const db = new Database("backend/db/leads.db");

async function runDelivery() {
    const leads = db.prepare(`
        SELECT * FROM leads_raw
        WHERE id NOT IN (SELECT lead_id FROM deliveries)
    `).all();

    for (const l of leads) {
        await deliverLeadController(l);
    }
}

runDelivery();
