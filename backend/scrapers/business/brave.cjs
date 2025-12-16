/**
 * BRAVE SEARCH SCRAPER
 * -------------------------------------------------------
 * Searches for roofing companies using Brave Search HTML.
 */

const axios = require("axios");
const { normalizeBusiness } = require("./service.cjs");

module.exports = async function braveScraper(city, service) {
    const query = `${service} contractors ${city}`;
    const url = `https://search.brave.com/search?q=${encodeURIComponent(query)}`;

    console.log("[BRAVE] Fetching:", url);

    try {
        const res = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        const html = res.data;

        const links = [...html.matchAll(
            /<a[^>]+href="(https:\/\/[^"]+)"[^>]*>(.*?)<\/a>/g
        )];

        return links.map(m => normalizeBusiness({
            source: "brave",
            website: m[1],
            name: m[2].replace(/<.*?>/g, ""),
            city
        }));

    } catch (err) {
        console.error("[BRAVE] Error:", err.message);
        return [];
    }
};
