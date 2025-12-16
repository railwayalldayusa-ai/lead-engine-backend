/**
 * NORMALIZE LEAD
 * ---------------------------------------------------
 * Converts ANY scraper output to universal format.
 */

module.exports = function normalizeLead(raw = {}) {
    return {
        source: raw.source || "unknown",
        city: raw.city || null,
        zipcode: raw.zipcode || null,
        title: raw.title || "",
        description: raw.description || "",
        url: raw.url || null,
        emails: raw.emails || [],
        phones: raw.phones || [],
        urgency: raw.urgency || 0,
        keyword: raw.keyword || null,
        scraped_at: raw.scraped_at || new Date().toISOString()
    };
};
