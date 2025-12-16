/**
 * Yelp Scraper
 * -------------------------------------------------------
 * Scrapes Yelp business listings for a given service category + city.
 * This is NOT API-based. It parses HTML via regex/text extraction.
 * Yelp blocks hard, so we keep it light and resilient.
 */

const axios = require("axios");
const logger = require("../utils/logger.cjs");

function parseYelp(html) {
    let results = [];

    // Names
    const nameRegex = /<a[^>]*class="css-[^"]*css-[^"]*css-.*?"[^>]*>(.*?)<\/a>/g;

    // Addresses
    const addressRegex = /<address[^>]*>(.*?)<\/address>/g;

    // Ratings (Yelp uses aria-label="4.5 star rating")
    const ratingRegex = /aria-label="([0-9.]+) star rating"/g;

    let matchName, matchAddress, matchRating;

    let names = [];
    let addresses = [];
    let ratings = [];

    while ((matchName = nameRegex.exec(html)) !== null) {
        names.push(matchName[1].replace(/\n/g, "").trim());
    }

    while ((matchAddress = addressRegex.exec(html)) !== null) {
        addresses.push(matchAddress[1].replace(/\n/g, "").trim());
    }

    while ((matchRating = ratingRegex.exec(html)) !== null) {
        ratings.push(matchRating[1]);
    }

    const count = Math.min(names.length, addresses.length, ratings.length);

    for (let i = 0; i < count; i++) {
        results.push({
            source: "yelp",
            name: names[i] || null,
            address: addresses[i] || null,
            rating: ratings[i] || null
        });
    }

    return results;
}

async function fetchCity(city, category) {
    try {
        const query = encodeURIComponent(category);
        const loc = encodeURIComponent(city);

        const url = `https://www.yelp.com/search?find_desc=${query}&find_loc=${loc}`;

        logger.info(`[YELP] Fetching: ${url}`);

        const response = await axios.get(url, {
            headers: {
                "User-Agent":
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122 Safari/537.36",
            },
            timeout: 15000,
        });

        const html = response.data;
        return parseYelp(html);
    } catch (err) {
        logger.error("[YELP] Error scraping:", err.message);
        return [];
    }
}

module.exports = async function yelpScraper(cityList, category) {
    logger.info("[YELP] Starting Yelp scraper...");

    let leads = [];

    for (const city of cityList) {
        const data = await fetchCity(city, category);
        leads.push(...data);
    }

    logger.info(`[YELP] Completed with ${leads.length} results.`);
    return leads;
};
