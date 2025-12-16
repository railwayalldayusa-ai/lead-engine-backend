/**
 * batchRunner.cjs
 * ---------------------------------------------------------
 * Processes batches of raw leads:
 * 1. Normalize
 * 2. Save to DB
 * 3. Auto-notify buyers
 */

const normalizeLead = require("../pipeline/leadNormalizer.cjs");
const saveLead = require("../../db/saveLead.cjs");
const routeLead = require("../../notifications/leadRouter.cjs");

module.exports = async function batchRunner(rawLeads = []) {
    console.log("Batch processing: " + rawLeads.length + " leads");

    let saved = 0;

    for (const raw of rawLeads) {
        try {
            const clean = normalizeLead(raw);
            if (!clean) continue;

            const leadId = await saveLead(clean);
            if (!leadId) continue;

            saved++;

            // Auto notify buyers
            await routeLead(clean);

        } catch (err) {
            console.log("❌ batchRunner ERROR:", err.message);
        }
    }

    console.log("Batch saved: " + saved);
    return saved;
};
