/**
 * bing.cjs — SIMULATED SEEKER SCRAPER
 * -------------------------------------------------
 * Used for storm forums, roof Q&A sites, keyword-based
 * “people asking for roof help” detection.
 */

module.exports = async function bingScraper(city, keywords = []) {
    console.log(">> Simulating Bing seeker scrape for:", city);

    const sample = keywords.map((kw, i) => ({
        business_name: `Homeowner Lead #${i + 1}`,
        rating: 0,
        review_count: 0,
        category: "Homeowner Lead",
        website: "",
        phone: "",
        address: city,
        latitude: null,
        longitude: null,
        google_id: "seek-" + i,
        urgency: 60 + i,
        description: kw + " request in " + city,
        emails: [],
        source: "seeker"
    }));

    return sample.slice(0, 3); // simulate 3 leads
};
