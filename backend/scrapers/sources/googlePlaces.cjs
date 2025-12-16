/**
 * GOOGLE PLACES SCRAPER
 * --------------------------------------------------------
 * Fetches business listings using Google Places API.
 */

const axios = require("axios");

module.exports = async function googlePlaces(city, keyword = "roofing contractor") {
    console.log(">> Google Places:", city);

    const apiKey = process.env.GOOGLE_PLACES_API_KEY;
    if (!apiKey) {
        console.log("!! Missing GOOGLE_PLACES_API_KEY");
        return [];
    }

    const query = `${keyword} ${city}`;
    const url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(
        query
    )}&key=${apiKey}`;

    try {
        const { data } = await axios.get(url, { timeout: 15000 });

        if (!data.results) return [];

        return data.results.map(b => ({
            source: "google_places",
            name: b.name,
            address: b.formatted_address,
            rating: b.rating,
            place_id: b.place_id,
            city,
            keyword,
            scraped_at: new Date().toISOString()
        }));
    } catch (err) {
        console.log("Google Places error:", err.message);
        return [];
    }
};
