require("dotenv").config();
const db = require("../db/database.cjs");
const { sendEmail } = require("./sendEmail.cjs");
const branding = require("../config/branding.cjs");

const FORTY_EIGHT_HOURS = 48 * 60 * 60 * 1000;

class OutreachEngine {
    async run() {
        console.log("====================================");
        console.log(`?? Outreach Run — ${branding.companyName}`);
        console.log("====================================");

        // Load buyers
        const buyers = await db.all("SELECT * FROM buyers");
        console.log(`?? Buyers Loaded: ${buyers.length}`);

        // 48-HOUR RULE + replied filter
        const eligibleLeads = await db.all(`
            SELECT * FROM leads
            WHERE replied = 0
            AND (last_emailed_at IS NULL OR last_emailed_at < ?)
        `, [Date.now() - FORTY_EIGHT_HOURS]);

        console.log(`?? Leads Eligible (48h rule): ${eligibleLeads.length}`);

        for (const lead of eligibleLeads) {
            for (const buyer of buyers) {
                const subject = `New Roofing Lead in ${lead.city}`;
                const html = `
                    <h2>New Lead</h2>
                    <p><strong>City:</strong> ${lead.city}</p>
                    <p><strong>Description:</strong> ${lead.description}</p>
                    <p><strong>Urgency:</strong> ${lead.urgency}%</p>
                `;

                const result = await sendEmail(buyer.email, subject, html);

                if (result.success) {
                    console.log(`?? Sent to ${buyer.email}`);
                } else {
                    console.log(`? Failed sending to ${buyer.email}: ${result.error}`);
                }
            }

            await db.run(
                "UPDATE leads SET emailed = 1, last_emailed_at = ? WHERE id = ?",
                [Date.now(), lead.id]
            );

            console.log(`? Lead ${lead.id} marked emailed at ${new Date().toISOString()}`);
        }

        console.log("?? Outreach Complete");
    }
}

module.exports = OutreachEngine;
