const fetch = require("node-fetch");

module.exports = async function googleBusiness(category, city) {
    console.log("[GOOGLE] Fetching:", category, city);

    const query = encodeURIComponent(`${category} ${city}`);

    const url = `https://serpapi.com/search.json?engine=google_maps&q=${query}&api_key=${process.env.SERPAPI_KEY}`;

    try {
        const res = await fetch(url);
        const data = await res.json();

        if (!data.local_results) return [];

        return data.local_results.map(b => ({
            source: "google",
            business_name: b.title || "",
            address: b.address || "",
            website: b.website || "",
            phone: b.phone || "",
            rating: b.rating || "",
            review_count: b.reviews || "",
            city,
            category,
            scraped_at: new Date().toISOString()
        }));

    } catch (err) {
        console.log("[GOOGLE] Error:", err.message);
        return [];
    }
};
