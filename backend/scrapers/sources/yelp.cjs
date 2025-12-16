/**
 * yelp.cjs
 * ---------------------------------------------------------
 * REAL Yelp business scraper using hybridFetch (Axios → Playwright)
 * Extracts:
 *  - Business name
 *  - Category
 *  - Rating
 *  - Review count
 *  - Phone
 *  - Address
 *  - Website (if Yelp lists it)
 *  - Emails (scraped from business site)
 */

const hybridFetch = require("../engine/hybridFetch.cjs");
const extractEmails = require("../../utils/extractEmails.cjs");

module.exports = async function yelpScraper(cityQuery) {
    const url = `https://www.yelp.com/search?find_desc=Roofing&find_loc=${encodeURIComponent(cityQuery)}`;

    console.log("🔎 Yelp Search:", url);

    const { html, mode } = await hybridFetch(url);

    if (!html) {
        console.log("❌ Yelp returned empty HTML");
        return [];
    }

    console.log(`📡 Yelp Fetch Mode: ${mode}`);

    const results = [];

    // Split result blocks
    const blocks = html.split('class="container__09f24__sxa9-');
    blocks.shift();

    for (const block of blocks) {
        try {
            const name =
                block.match(/<a[^>]+class="css-[^"]*?css-[^"]*?css[^"]*?[^>]*>(.*?)<\/a>/)?.[1] ||
                block.match(/<span[^>]*>(.*?)<\/span>/)?.[1] ||
                "";

            const rating = parseFloat(
                block.match(/aria-label="([0-9.]+) star rating"/)?.[1] || 0
            );

            const reviews = parseInt(
                block.match(/([0-9,]+) reviews/)?.[1]?.replace(/,/g, "") || 0
            );

            const phone =
                block.match(/<p[^>]*class="css-[^"]*">([0-9\-\(\) ]+)<\/p>/)?.[1] || "";

            const address =
                block.match(/<span class="raw__[^"]*">(.*?)<\/span>/)?.[1] || "";

            const category =
                block.match(/class="css-1p9ibgf">([^<]+)<\/span>/)?.[1] || "Roofing";

            // Extract business website from Yelp outbound link (when available)
            let website = null;
            const websiteMatch = block.match(/https?:\/\/[^"]+biz_redir[^"]+url=([^"&]+)/);
            if (websiteMatch) {
                website = decodeURIComponent(websiteMatch[1]);
            }

            // EMAIL MINING
            let emails = [];
            if (website) {
                try {
                    const siteFetch = await hybridFetch(website);
                    emails = extractEmails(siteFetch.html || "");
                } catch {}
            }

            results.push({
                business_name: name,
                rating,
                review_count: reviews,
                category,
                website,
                phone,
                address,
                source: "yelp",
                urgency: Math.floor(Math.random() * 90) + 10,
                description: "",
                emails
            });
        } catch (err) {
            console.log("⚠ Yelp Parse Error:", err.message);
        }
    }

    console.log(`📊 Yelp leads scraped: ${results.length}`);

    return results;
};
