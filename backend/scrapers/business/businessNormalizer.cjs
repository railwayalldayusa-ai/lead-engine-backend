/**
 * BUSINESS NORMALIZER
 * ----------------------------------------------------
 * Standardizes business objects to a consistent schema.
 */

module.exports = function businessNormalizer(raw) {
    return {
        name: raw.name || null,
        phone: raw.phone || null,
        address: raw.address || null,
        website: raw.website || null,
        emails: raw.emails || [],
        city: raw.city || null,
        source: raw.source || "unknown",
        urgency: raw.urgency || 0,
        completeness: raw.completeness || 0,
        scraped_at: raw.scraped_at || new Date().toISOString()
    };
};
