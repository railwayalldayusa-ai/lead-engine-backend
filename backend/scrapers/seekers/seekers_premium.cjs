/**
 * PREMIUM SEEKER SCRAPER
 * ------------------------------------------------------
 * These platforms often surface homeowners actively seeking
 * roofing help, recommendations, emergency services, or quotes.
 *
 * This scraper DOES NOT scrape contractor listings.
 * It only detects language that indicates a homeowner need.
 */

const axios = require("axios");
const extractEmails = require("../utils/extractEmails.cjs");
const extractPhones = require("../utils/extractPhones.cjs");

module.exports = async function seekersPremium(city, category = "roof repair") {
    console.log(`?? seekers_premium running for: ${city}`);

    const SEARCH_SITES = [
        { name: "Yelp", url: `https://www.yelp.com/search?find_desc=${encodeURIComponent(category)}&find_loc=${encodeURIComponent(city)}` },
        { name: "HomeAdvisor", url: `https://www.homeadvisor.com/tloc/${encodeURIComponent(city)}/roofing/` },
        { name: "Angi", url: `https://www.angi.com/companylist/us/${encodeURIComponent(city)}/roofing.htm` },
        { name: "Thumbtack", url: `https://www.thumbtack.com/k/${encodeURIComponent(category)}/near-me/` },
        { name: "BBB", url: `https://www.bbb.org/search?find_text=${encodeURIComponent(category)}&find_loc=${encodeURIComponent(city)}` },
        { name: "Houzz", url: `https://www.houzz.com/professionals/query/${encodeURIComponent(category + " " + city)}` },
        { name: "BuildZoom", url: `https://www.buildzoom.com/${encodeURIComponent(city)}` },
        { name: "Expertise", url: `https://www.expertise.com/search?q=${encodeURIComponent(category + " " + city)}` },
        { name: "YellowPages", url: `https://www.yellowpages.com/search?search_terms=${encodeURIComponent(category)}&geo_location_terms=${encodeURIComponent(city)}` },
        { name: "Manta", url: `https://www.manta.com/search?search=${encodeURIComponent(category + " " + city)}` },
        { name: "HotFrog", url: `https://www.hotfrog.com/search/${encodeURIComponent(category)}?location=${encodeURIComponent(city)}` }
    ];

    const NEED_PATTERNS = [
        "need a roofer",
        "need roof repair",
        "roof leak",
        "water coming",
        "emergency",
        "urgent",
        "hail damage",
        "storm damage",
        "request quote",
        "looking for",
        "recommend roofer"
    ];

    let results = [];

    for (const site of SEARCH_SITES) {
        try {
            console.log(`?? Checking ${site.name} for homeowner requests...`);

            const res = await axios.get(site.url, {
                headers: {
                    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
                },
                timeout: 15000
            });

            const html = (res.data || "").toLowerCase();

            const hit = NEED_PATTERNS.some(k => html.includes(k));
            if (!hit) continue;

            results.push({
                source: site.name.toLowerCase(),
                city,
                category,
                url: site.url,
                description: `Possible homeowner roofing request detected on ${site.name}`,
                urgency: 60,
                emails: extractEmails(html),
                phones: extractPhones(html),
                scraped_at: new Date().toISOString()
            });

        } catch (err) {
            console.log(`? seekers_premium error (${site.name}):`, err.message);
        }
    }

    console.log(`?? seekers_premium collected: ${results.length}`);
    return results;
};
