/**
 * aiEnricher.cjs – PACK 5
 * Full AI enrichment pipeline.
 */

const { scoreUrgency } = require("./aiUrgency.cjs");
const { classifyLead } = require("./aiClassifier.cjs");
const { detectStorm } = require("./aiStorm.cjs");

module.exports.enrichLead = async function enrichLead(lead) {
    const text = `
Business: ${lead.business_name}
Desc: ${lead.description}
Category: ${lead.category}
Source: ${lead.source}
`;

    const urgency = await scoreUrgency(text);
    const classify = await classifyLead(text);
    const storm = await detectStorm(text);

    return {
        ...lead,
        urgency: urgency.urgency,
        urgency_reason: urgency.reason,
        category_ai: classify.category,
        category_probability: classify.probability,
        keywords: classify.keywords,
        storm_related: storm.storm_related,
        storm_confidence: storm.confidence,
        storm_triggers: storm.trigger_words
    };
};
