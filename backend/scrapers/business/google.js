const axios = require("axios");
const logger = require("../../utils/logger");
const { scrapePage } = require("../../utils/playwrightEngine.cjs");
const { GOOGLE_PLACES_API_KEY } = require("../../config/env");

module.exports = async function scrapeGoogle(city, category) {
    logger.info(`[GOOGLE] Searching Google Places for: ${category} in ${city}`);

    const query = encodeURIComponent(`${category} in ${city}`);
    const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${query}&key=${GOOGLE_PLACES_API_KEY}`;

    try {
        const res = await axios.get(url);

        if (!res.data || !Array.isArray(res.data.results)) {
            logger.warn("[GOOGLE] Invalid or empty response.");
            return [];
        }

        const results = [];

        for (const biz of res.data.results) {
            const website = biz.website || "";
            let contacts = { emails: [], phones: [] };

            if (website) {
                logger.debug(`[GOOGLE] Scraping contact info from ${website}`);
                const scraped = await scrapePage(website, { smartExtract: true });
                if (scraped.success) {
                    contacts = scraped.contacts;
                }
            }

            results.push({
                name: biz.name || "",
                address: biz.formatted_address || "",
                rating: biz.rating || null,
                city,
                website,
                emails: contacts.emails,
                phones: contacts.phones,
                source: "google"
            });
        }

        logger.info(`[GOOGLE] Completed. Found ${results.length} businesses.`);
        return results;

    } catch (err) {
        logger.error("[GOOGLE] Error: " + err.message);
        return [];
    }
};
