/**
 * ENRICH ENGINE
 * -------------------------------------------------------
 * Combines:
 * - Quality score
 * - Contact extraction
 * - Damage classification
 * - Summary
 */

const { extractFields } = require("./extractor.cjs");
const { classifyLead } = require("./classifier.cjs");
const { summarizeLead } = require("./summarizer.cjs");
const qualityEngine = require("./qualityEngine.cjs");
const logger = require("../../utils/logger.cjs");

module.exports = function enrichEngine(rawLeads) {
    logger.info("[ENRICH] Starting lead enrichment pipeline...");

    // Step 1: quality filtering
    const qualityFiltered = qualityEngine(rawLeads);

    const enriched = qualityFiltered.map(lead => {
        const contact = extractFields(lead.text || "");
        const classification = classifyLead(lead.text || "");
        const summary = summarizeLead(lead.text || "");

        return {
            ...lead,
            summary,
            damageType: classification.damageType,
            urgency: classification.urgency,
            contact,
            enrichedAt: new Date().toISOString()
        };
    });

    logger.info(`[ENRICH] Completed ? ${enriched.length} enriched leads`);

    return enriched;
};
