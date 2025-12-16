const axios = require("axios");
const { normalizeBusiness } = require("./service.cjs");

module.exports = async function googleScraper(city, service) {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;
    if (!apiKey) {
        console.error("[GOOGLE] Missing API key");
        return [];
    }

    const query = `${service} contractors in ${city}`;
    const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(query)}&key=${apiKey}`;

    console.log("[GOOGLE] Fetching:", url);

    try {
        const res = await axios.get(url);
        const list = res.data.results || [];

        return list.map(item => normalizeBusiness({
            source: "google",
            name: item.name,
            phone: item.formatted_phone_number,
            address: item.formatted_address,
            website: item.website,
            rating: item.rating,
            reviews: item.user_ratings_total,
            city
        }));

    } catch (err) {
        console.error("[GOOGLE] Error:", err.message);
        return [];
    }
};
