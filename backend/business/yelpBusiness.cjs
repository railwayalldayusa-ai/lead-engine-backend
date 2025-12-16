const fetch = require("node-fetch");

module.exports = async function yelpBusiness(category, city) {
    console.log("[YELP] Fetching:", category, city);

    const url = `https://api.yelp.com/v3/businesses/search?location=${encodeURIComponent(city)}&term=${encodeURIComponent(category)}`;

    try {
        const res = await fetch(url, {
            headers: {
                Authorization: `Bearer ${process.env.YELP_API_KEY}`
            }
        });

        const data = await res.json();
        if (!data.businesses) return [];

        return data.businesses.map(b => ({
            source: "yelp",
            business_name: b.name,
            address: (b.location.display_address || []).join(", "),
            website: "",
            phone: b.phone || "",
            rating: b.rating || "",
            review_count: b.review_count || "",
            city,
            category,
            scraped_at: new Date().toISOString()
        }));

    } catch (err) {
        console.log("[YELP] Error:", err.message);
        return [];
    }
};
