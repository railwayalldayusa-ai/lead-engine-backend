const db = require("../db/db.cjs");
const scoreLead = require("../ai/scoreLead.cjs");
const normalizeLead = require("../ai/normalizeLead.cjs");
const deliverLead = require("./deliverEngine.cjs");
const drip = require("./dripEngine.cjs");

module.exports = function hourlyTasks() {
    const newLeads = db.query(`
        SELECT * FROM leads_raw
        WHERE id NOT IN (SELECT raw_id FROM leads_scored)
    `).all();

    newLeads.forEach(lead => {
        const scored = scoreLead(lead);
        const summary = normalizeLead(lead);

        db.query(`
            INSERT INTO leads_scored (raw_id, score, intent, category, urgency, sellable)
            VALUES (?, ?, ?, ?, ?, ?)
        `).run(
            lead.id,
            scored.score,
            scored.intent,
            scored.category,
            scored.urgency,
            scored.sellable
        );

        if (scored.sellable) {
            deliverLead(lead.id);
        }
    });

    drip();

    console.log("? Hourly pipeline finished.");
};
