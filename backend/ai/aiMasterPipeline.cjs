/**
 * aiMasterPipeline.cjs
 * ------------------------------------------------------
 * Runs all AI enrichments:
 * - classify
 * - urgency
 * - quality
 * - dedupe
 */

const classify = require("./aiLeadClassifier.cjs");
const urgency = require("./aiUrgencyScorer.cjs");
const quality = require("./aiQualityScorer.cjs");
const dedupe = require("./aiDeduper.cjs");

module.exports = async function aiPipeline(rawLeads) {
    // First semantic dedupe
    const unique = await dedupe(rawLeads);

    const enriched = [];
    for (const lead of unique) {
        const cls = await classify(lead);
        const urg = await urgency(lead);
        const q = await quality(lead);

        enriched.push({
            ...lead,
            ai_category: cls.category,
            ai_intent: cls.intent,
            ai_service_type: cls.service_type,
            ai_urgency: urg,
            ai_quality: q
        });
    }

    return enriched;
};
