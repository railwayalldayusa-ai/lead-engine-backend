/**
 * YELLOWPAGES SCRAPER
 * -------------------------------------------------------
 * Uses lightweight HTML regex extraction without Playwright.
 */

const axios = require("axios");
const { normalizeBusiness } = require("./service.cjs");

module.exports = async function yellowPagesScraper(city, service) {
    const url = `https://www.yellowpages.com/search?search_terms=${encodeURIComponent(service)}&geo_location_terms=${encodeURIComponent(city)}`;

    console.log("[YP] Fetching:", url);

    try {
        const res = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        const html = res.data;

        const entries = [...html.matchAll(
            /class="business-name.*?>(.*?)<\/a>[\s\S]*?class="phone.*?>(.*?)</g
        )];

        return entries.map(m => normalizeBusiness({
            source: "yellowpages",
            name: m[1]?.trim(),
            phone: m[2]?.trim(),
            city
        }));

    } catch (err) {
        console.error("[YP] Error:", err.message);
        return [];
    }
};
