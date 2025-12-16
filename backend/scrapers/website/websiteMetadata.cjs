/**
 * WEBSITE METADATA SCRAPER
 * ----------------------------------------------------
 * Extracts structured metadata from a business site:
 *   - OG tags
 *   - description
 *   - keywords
 *   - schema.org organization JSON
 */

module.exports = function websiteMetadata(html) {
    if (!html) return {};

    function extract(tag) {
        const match = html.match(new RegExp(`<meta[^>]*${tag}[^>]*content=["']([^"']+)["']`, "i"));
        return match ? match[1] : null;
    }

    const description = extract("name=[\"']description[\"']");
    const ogTitle = extract("property=[\"']og:title[\"']");
    const ogDesc = extract("property=[\"']og:description[\"']");
    const ogImage = extract("property=[\"']og:image[\"']");
    const keywords = extract("name=[\"']keywords[\"']");

    const schemaMatch = html.match(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/i);
    let schema = null;

    try {
        if (schemaMatch) schema = JSON.parse(schemaMatch[1]);
    } catch (_) {}

    return {
        description,
        ogTitle,
        ogDesc,
        ogImage,
        keywords,
        schema
    };
};
