/**
 * normalize.cjs
 * ---------------------------------------------------------
 * Converts raw scraper output into a consistent DB object.
 */

module.exports = function normalize(raw) {
    if (!raw || typeof raw !== "object") {
        return {
            google_id: null,
            business_name: "Unknown",
            phone: "",
            website: "",
            address: "",
            city: "",
            category: "Roofing",
            description: "",
            urgency: 0,
            source: "unknown"
        };
    }

    return {
        google_id: raw.google_id || raw.id || null,
        business_name: raw.business_name || raw.name || "Unknown",
        phone: raw.phone || "",
        website: raw.website || "",
        address: raw.address || "",
        city: raw.city || "",
        category: raw.category || "Roofing",
        description: raw.description || "",
        urgency: Number(raw.urgency || 0),
        source: raw.source || "unknown"
    };
};
