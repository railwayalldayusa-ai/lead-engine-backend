/**
 * leadEnrichmentEngine.cjs
 * -----------------------------------------------------
 * FULL ENRICHMENT PIPELINE:
 * - Normalize phone
 * - Contact enrichment
 * - AI enrichment
 * - Packaged into final object
 */

const { normalizePhone } = require("./phoneNormalize.cjs");
const { enrichContact } = require("./enrichContact.cjs");
const { enrichAI } = require("./enrichAI.cjs");
const db = require("../db/database.cjs");

module.exports.enrichLead = async function (leadId) {
    return new Promise((resolve, reject) => {
        db.get(`SELECT * FROM leads WHERE id=?`, [leadId], async (err, lead) => {
            if (err || !lead) return reject("Lead not found");

            try {
                // PHONE NORMALIZATION
                lead.phone = normalizePhone(lead.phone);

                // CONTACT ENRICHMENT (domain, emails, favicon)
                const contact = await enrichContact(lead);

                // AI ENRICHMENT (category, summary, NLP expansion)
                const aiData = await enrichAI(lead);

                const enriched = {
                    ...lead,
                    ...contact,
                    ...aiData,
                    enriched_at: new Date().toISOString()
                };

                // SAVE ENRICHED DATA INTO DB
                const stmt = `
                    UPDATE leads
                    SET
                        phone = ?,
                        enriched_json = ?
                    WHERE id = ?
                `;

                db.run(stmt, [
                    enriched.phone,
                    JSON.stringify(enriched),
                    leadId
                ]);

                resolve(enriched);

            } catch (e) {
                reject(e);
            }
        });
    });
};
