/**
 * BUSINESS ENHANCER
 * ----------------------------------------------------
 * Takes raw business data and enriches it with:
 *   - normalized fields
 *   - category tags
 *   - urgency weighting
 *   - completeness score
 */

module.exports = function businessEnhancer(record) {
    if (!record) return null;

    const score =
        (record.name ? 20 : 0) +
        (record.phone ? 20 : 0) +
        (record.website ? 20 : 0) +
        (record.emails && record.emails.length ? 20 : 0) +
        (record.address ? 20 : 0);

    record.completeness = score;

    // Assign urgency weight for outreach
    record.urgency =
        score >= 80 ? 90 :
        score >= 60 ? 70 :
        score >= 40 ? 50 :
        25;

    return record;
};
