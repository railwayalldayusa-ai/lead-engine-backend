/**
 * leadNormalizer.cjs — FINAL
 * ------------------------------------------------------
 * Normalizes lead structure + assigns urgency scoring.
 */

module.exports = function normalizeLead(raw) {
    if (!raw || typeof raw !== "object") return null;

    const text = (raw.description || "").toLowerCase();

    const stormKeywords = [
        "hail", "storm", "wind", "tornado",
        "leak", "insurance", "emergency"
    ];

    const urgencyBoost = stormKeywords.some(k => text.includes(k))
        ? 20
        : 0;

    return {
        business_name: raw.business_name || raw.name || "",
        rating: raw.rating || 0,
        review_count: raw.review_count || 0,
        category: raw.category || "Unknown",
        website: raw.website || "",
        phone: raw.phone || "",
        address: raw.address || "",
        latitude: raw.latitude || null,
        longitude: raw.longitude || null,
        source: raw.source || "unknown",
        urgency: (raw.urgency || 50) + urgencyBoost,
        description: raw.description || "",
        emails: raw.emails || [],
        google_id: raw.google_id || null
    };
};
