/**
 * BING PLACES SCRAPER
 * --------------------------------------------------------
 * Scrapes business info via Bing Search HTML.
 */

const axios = require("axios");

module.exports = async function bingPlaces(city, keyword = "roofing contractor") {
    console.log(">> Bing Places:", city);

    const query = `${keyword} ${city}`;
    const url = `https://www.bing.com/search?q=${encodeURIComponent(query)}`;

    try {
        const { data: html } = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" },
            timeout: 15000
        });

        const matches = [...html.matchAll(/<li class="b_algo">([\s\S]*?)<\/li>/g)];

        return matches.map((m, idx) => ({
            id: idx + 1,
            source: "bing_places",
            city,
            name: (m[1].match(/<h2>(.*?)<\/h2>/)?.[1] ?? "").replace(/<.*?>/g, ""),
            snippet: (m[1].match(/<p>(.*?)<\/p>/)?.[1] ?? "").replace(/<.*?>/g, ""),
            url: m[1].match(/href="(.*?)"/)?.[1] ?? "",
            scraped_at: new Date().toISOString()
        }));
    } catch (err) {
        console.log("Bing error:", err.message);
        return [];
    }
};
