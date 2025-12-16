/**
 * bbb.cjs
 * ---------------------------------------------------------
 * Pulls accredited business listings from BBB.org
 */

const hybridFetch = require("../engine/hybridFetch.cjs");

module.exports = async function bbbScraper(city, keyword = "roofer") {
    const query = encodeURIComponent(keyword);
    const url = `https://www.bbb.org/search?find_country=USA&find_loc=${encodeURIComponent(
        city
    )}&find_text=${query}`;

    console.log("🏅 BBB:", url);

    const { html } = await hybridFetch(url);
    if (!html) return [];

    const blocks = [...html.matchAll(/<div class="SearchResultCard__CardWrapper.*?">(.*?)<\/div>/gs)];

    return blocks.map(b => {
        const text = b[1];

        return {
            business_name:
                text.match(/itemprop="name">([^<]+)/)?.[1] || "",
            rating:
                parseFloat(
                    text.match(/"ratingValue":\s*([\d.]+)/)?.[1] || 0
                ),
            review_count:
                parseInt(
                    text.match(/"reviewCount":\s*(\d+)/)?.[1] || 0
                ),
            address:
                text.match(/itemprop="streetAddress">([^<]+)/)?.[1] || "",
            phone:
                text.match(/itemprop="telephone">([^<]+)/)?.[1] || "",
            category: "BBB Accredited",
            source: "bbb"
        };
    });
};
