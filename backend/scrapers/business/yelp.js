const logger = require("../../utils/logger");
const { scrapePage } = require("../../utils/playwrightEngine.cjs");

module.exports = async function scrapeYelp(city, category) {
    const urlCity = encodeURIComponent(city);
    const urlCategory = encodeURIComponent(category);
    const url = `https://www.yelp.com/search?find_desc=${urlCategory}&find_loc=${urlCity}`;

    logger.info(`[YELP] Visiting Yelp search for ${category} in ${city}`);

    const pageResult = await scrapePage(url);

    if (!pageResult.success) {
        logger.warn("[YELP] Failed to load Yelp page.");
        return [];
    }

    const html = pageResult.html;

    const nameMatches = [...html.matchAll(/<a[^>]+class="[^"]*css-[^"]*[^>]*>([^<]+)<\/a>/g)];
    const results = [];

    nameMatches.forEach(m => {
        const name = m[1];
        results.push({
            name,
            city,
            website: "",
            emails: [],
            phones: [],
            source: "yelp"
        });
    });

    logger.info(`[YELP] Extracted ${results.length} business names (Yelp hides websites).`);
    return results;
};
