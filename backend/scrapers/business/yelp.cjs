const axios = require("axios");
const { normalizeBusiness } = require("./service.cjs");

module.exports = async function yelpScraper(city, service) {
    const url = `https://www.yelp.com/search?find_desc=${encodeURIComponent(service)}&find_loc=${encodeURIComponent(city)}`;

    console.log("[YELP] Fetching:", url);

    try {
        const res = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        const matches = [...res.data.matchAll(/"name":"(.*?)".*?"rating":(.*?),/gs)];

        return matches.map(m => normalizeBusiness({
            source: "yelp",
            name: m[1],
            rating: Number(m[2]),
            city
        }));

    } catch (err) {
        console.error("[YELP] Error:", err.message);
        return [];
    }
};
