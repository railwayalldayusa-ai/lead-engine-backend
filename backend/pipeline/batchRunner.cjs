/**
 * batchRunner.cjs
 * ---------------------------------------------------------
 * Processes a list of leads → normalize → DB save → notify buyers.
 */

const normalize = require("./normalize.cjs");
const db = require("../db/connect.cjs");

const matchBuyers = require("../buyers/buyerMatch.cjs");
const { load, save } = require("../buyers/buyers.cjs");
const sendEmail = require("../notifications/emailService.cjs");

module.exports = async function processBatch(leads) {
    const buyers = load();
    let saved = 0;

    for (const raw of leads) {
        const lead = normalize(raw);

        // Save into DB
        try {
            await db.run(
                `INSERT INTO leads 
                (google_id, business_name, phone, website, address, city, category, description, urgency, source)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    lead.google_id,
                    lead.business_name,
                    lead.phone,
                    lead.website,
                    lead.address,
                    lead.city,
                    lead.category,
                    lead.description,
                    lead.urgency,
                    lead.source
                ]
            );
            saved++;
        } catch (err) {
            console.log("⚠ DB Insert Skipped:", err.message);
        }

        // Match buyers
        const matches = matchBuyers(lead);

        for (const b of matches) {
            const sent = await sendEmail(b, lead);

            if (sent) {
                b.sent_leads.push(lead.google_id);
                b.budget -= b.price_per_lead; // reduce buyer budget
            }
        }
    }

    // Save updated buyer states
    save(buyers);

    console.log(`Batch saved: ${saved}`);
};
