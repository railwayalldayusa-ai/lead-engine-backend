/**
 * SAVE BATCH
 * -------------------------------------------------------
 * Runs:
 *   - pipelineRouter on each lead
 *   - advanced dedupe
 *   - saves into DB
 */

const pipelineRouter = require("./pipelineRouter.cjs");
const dedupeAdvanced = require("../integrity/dedupeAdvanced.cjs");
const saveLead = require("./saveLead.cjs");

module.exports = async function saveBatch(rawLeads = []) {
    // Pipeline process
    const processed = rawLeads
        .map(pipelineRouter)
        .filter(Boolean);

    // Deduplicate
    const unique = dedupeAdvanced(processed);

    // Save to DB
    let saved = 0;

    for (const lead of unique) {
        const id = await saveLead(lead);
        if (id) saved++;
    }

    return { saved, total: unique.length };
};
