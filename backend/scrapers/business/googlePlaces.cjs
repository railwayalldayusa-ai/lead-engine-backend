/**
 * Google Places Business Scraper
 * ----------------------------------------
 * Scrapes roofing companies by city using Google Places API.
 * Returns structured business leads.
 */

const axios = require("axios");
const logger = require("../utils/logger.cjs");

const GOOGLE_KEY = process.env.GOOGLE_PLACES_API_KEY;

if (!GOOGLE_KEY) {
    logger.error("[GOOGLE] Missing GOOGLE_PLACES_API_KEY");
}

async function fetchCity(city, category) {
    try {
        const query = encodeURIComponent(`${category} in ${city}`);
        const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${query}&key=${GOOGLE_KEY}`;

        logger.info(`[GOOGLE] Fetching: ${url}`);

        const response = await axios.get(url);
        const data = response.data;

        if (!data || !data.results) {
            logger.error("[GOOGLE] Invalid response format");
            return [];
        }

        return data.results.map(biz => ({
            source: "google_places",
            name: biz.name || null,
            address: biz.formatted_address || null,
            rating: biz.rating || null,
            reviews: biz.user_ratings_total || null,
            location: biz.geometry?.location || null,
            business_status: biz.business_status || null,
            types: biz.types || [],
            place_id: biz.place_id || null
        }));
    } catch (err) {
        logger.error("[GOOGLE] Error fetching:", err.message);
        return [];
    }
}

module.exports = async function googlePlacesScraper(cityList, category) {
    logger.info("[GOOGLE] Starting Google Places scraper...");

    let leads = [];

    for (const city of cityList) {
        const results = await fetchCity(city, category);
        leads.push(...results);
    }

    logger.info(`[GOOGLE] Completed. Total results: ${leads.length}`);
    return leads;
};
