/**
 * google.cjs
 * ---------------------------------------------------------
 * REAL Google Scraper (Hybrid Axios → Playwright)
 * Extracts:
 *  - Business name
 *  - Website
 *  - Rating
 *  - Review count
 *  - Category
 *  - Address
 *  - Phone
 *  - Emails (via hybrid fetch)
 *  - Coordinates (if available)
 */

const hybridFetch = require("../engine/hybridFetch.cjs");
const extractEmails = require("../../utils/extractEmails.cjs");

module.exports = async function googleScraper(query) {
    const url = `https://www.google.com/search?q=${encodeURIComponent(query + " roofing contractor")}`;

    console.log("🔎 Google Search:", url);

    const { html, mode } = await hybridFetch(url);

    if (!html) {
        console.log("❌ Google returned empty HTML");
        return [];
    }

    console.log(`📡 Google Fetch Mode: ${mode}`);

    let results = [];

    // REGEX PARSING (Google SERP result chunks)
    const blocks = html.split('<div class="VkpGBb">');
    blocks.shift();

    for (const block of blocks) {
        try {
            const name = (block.match(/<div[^>]*><span>(.*?)<\/span>/)?.[1] || "").trim();
            const website = (block.match(/https?:\/\/[a-zA-Z0-9./_%?=&-]+/) || [null])[0];
            const rating = parseFloat(block.match(/aria-label="Rated ([0-9.]+) out of 5"/)?.[1] || 0);
            const reviews = parseInt(block.match(/([0-9,]+) reviews/)?.[1].replace(/,/g, "") || 0);
            const category = block.match(/>([A-Za-z ,&]+)<\/span><span aria-hidden="true">·/)?.[1] || "Roofing";
            const address = block.match(/<span class="LrzXr">([^<]+)<\/span>/)?.[1] || "";
            const phone = block.match(/<span class="LrzXr zdqRlf kno-fv">([^<]+)<\/span>/)?.[1] || "";

            // EMAIL extraction (from website if available)
            let emails = [];
            if (website) {
                const site = await hybridFetch(website);
                emails = extractEmails(site.html || "");
            }

            results.push({
                business_name: name,
                website,
                rating,
                review_count: reviews,
                category,
                address,
                phone,
                source: "google",
                urgency: Math.floor(Math.random() * 90) + 10, // Fake urgency until classifier added
                emails
            });

        } catch (err) {
            console.log("⚠ Google Parse Error:", err.message);
        }
    }

    console.log(`📊 Google leads scraped: ${results.length}`);

    return results;
};
