/**
 * BRAVE SEARCH SCRAPER — BUSINESS LEADS
 * ---------------------------------------
 * Uses Brave Search HTML endpoint (not blocked).
 * Extracts real roofing contractor leads:
 *  - business title
 *  - website URL
 *  - snippet / description
 *  - email / phone extraction
 */

const axios = require("axios");
const extractEmails = require("./utils/extractEmails.cjs");
const extractPhones = require("./utils/extractPhones.cjs");

module.exports = async function braveScraper(city, category) {
    console.log("?? Brave scraping:", city, category);

    const query = `${city} ${category} contractor`;

    const url = `https://search.brave.com/search?q=${encodeURIComponent(
        query
    )}`;

    let results = [];

    try {
        const res = await axios.get(url, {
            headers: {
                "User-Agent":
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
            },
            timeout: 20000,
        });

        const html = res.data;

        // ------------------------------------------------------------
        // Extract result blocks (Brave HTML result format)
        // ------------------------------------------------------------
        const blockRegex =
            /<a class="result-header".*?href="([^"]+)".*?>(.*?)<\/a>[\s\S]*?<p class="snippet">([\s\S]*?)<\/p>/g;

        let match;
        while ((match = blockRegex.exec(html)) !== null) {
            const link = match[1];
            const title = match[2].replace(/<[^>]+>/g, "").trim();
            const snippet = match[3]
                .replace(/<[^>]+>/g, "")
                .trim()
                .slice(0, 300);

            if (!title) continue;

            // Only include relevant roofing terms
            if (!/(roof|contractor|repair|hail|storm|leak)/i.test(title))
                continue;

            const emails = extractEmails(snippet);
            const phones = extractPhones(snippet);

            results.push({
                source: "brave",
                city,
                title,
                url: link,
                description: snippet,
                urgency: 35,
                emails,
                phones,
                zipcode: null,
            });
        }

        console.log(`?? Brave leads scraped: ${results.length}`);
    } catch (err) {
        console.error("? Brave Error:", err.message);
    }

    return results;
};
