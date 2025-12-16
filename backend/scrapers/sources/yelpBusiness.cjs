/**
 * YELP BUSINESS SCRAPER
 * --------------------------------------------------------
 * Extracts business listings and metadata from Yelp HTML.
 */

const axios = require("axios");

module.exports = async function yelpBusiness(city, keyword = "roofing") {
    console.log(">> Yelp Business:", city);

    const url = `https://www.yelp.com/search?find_desc=${encodeURIComponent(
        keyword
    )}&find_loc=${encodeURIComponent(city)}`;

    try {
        const { data } = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" },
            timeout: 15000
        });

        const html = data.toLowerCase();

        const bizBlocks = [...html.matchAll(/"businessName":"(.*?)".*?"rating":(.*?),/g)];

        return bizBlocks.map(m => ({
            source: "yelp",
            city,
            name: m[1],
            rating: parseFloat(m[2]),
            url,
            scraped_at: new Date().toISOString()
        }));
    } catch (err) {
        console.log("Yelp error:", err.message);
        return [];
    }
};
