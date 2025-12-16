/**
 * leadReputation.cjs
 * -----------------------------------------------------
 * Computes reputation score based on:
 * - AI classification
 * - Dedupe check
 * - Source trust
 * - Contact richness
 * - Description completeness
 */

module.exports.computeReputation = function (lead, cls, duplicateCheck) {
    let score = 50;

    // Deduping
    if (duplicateCheck.duplicate) score -= 40;

    // Contact info
    if (lead.phone) score += 10;
    if (lead.contact_email) score += 8;

    // Description quality
    if (lead.description && lead.description.length > 80) score += 10;
    if (lead.description && lead.description.length < 20) score -= 10;

    // Urgency influence
    score += Math.floor((cls.urgency || 0) / 10);

    // Storm damage = higher value
    if (cls.type === "storm damage") score += 10;

    // Craigslist weaker trust
    if (lead.source === "craigslist") score -= 5;

    if (score < 0) score = 0;
    if (score > 100) score = 100;

    return score;
};
