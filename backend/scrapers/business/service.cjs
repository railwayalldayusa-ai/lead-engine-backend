/**
 * SERVICE NORMALIZATION + ROOFING INTELLIGENCE
 * --------------------------------------------------------
 * Converts raw scraped business records into a clean,
 * standardized lead object ready for CSV/JSON output.
 */

module.exports = {
    SERVICE_KEYWORDS: [
        "roof", "roofing", "roofer",
        "leak repair", "shingle", "metal roof",
        "roof replacement", "storm damage"
    ],

    normalizeBusiness(raw) {
        if (!raw) return null;

        const clean = {
            source: raw.source || "unknown",
            name: raw.name?.trim() || null,
            phone: raw.phone || null,
            email: raw.email || null,
            website: raw.website || null,
            rating: raw.rating || null,
            reviews: raw.reviews || null,
            address: raw.address || null,
            city: raw.city || null,
            category: "roofing",
            confidence: 0
        };

        const text = JSON.stringify(raw).toLowerCase();

        let score = 0;
        for (const k of module.exports.SERVICE_KEYWORDS) {
            if (text.includes(k)) score += 10;
        }

        clean.confidence = score;
        return clean;
    }
};
