/**
 * BING SEARCH SCRAPER — BUSINESS LEADS
 * ---------------------------------------
 * Scrapes Contractor Leads From Bing Search:
 *  - Business title
 *  - Website URL
 *  - Snippet / description
 *  - Email & phone extraction
 *
 * Much more stable than Google scraping.
 */

const axios = require("axios");
const extractEmails = require("./utils/extractEmails.cjs");
const extractPhones = require("./utils/extractPhones.cjs");

module.exports = async function bingScraper(city, category) {
    console.log("?? Bing scraping:", city, category);

    const query = `${city} ${category} contractor`;

    const url = `https://www.bing.com/search?q=${encodeURIComponent(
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
        // Extract standard Bing result blocks
        // ------------------------------------------------------------
        const blockRegex =
            /<li class="b_algo">([\s\S]*?)<\/li>/g;

        let match;
        while ((match = blockRegex.exec(html)) !== null) {
            const block = match[1];

            // Title
            const titleMatch = block.match(/<h2><a href="([^"]+)"[^>]*>(.*?)<\/a>/);
            if (!titleMatch) continue;

            const link = titleMatch[1];
            const title = titleMatch[2].replace(/<[^>]+>/g, "").trim();

            // Snippet
            const snippetMatch = block.match(/<p>(.*?)<\/p>/);
            const snippet = snippetMatch
                ? snippetMatch[1].replace(/<[^>]+>/g, "").trim()
                : "";

            // Roofing relevance filter
            const body = (title + " " + snippet).toLowerCase();
            if (
                !/(roof|roofer|contractor|repair|hail|storm|leak)/i.test(
                    body
                )
            )
                continue;

            const emails = extractEmails(snippet);
            const phones = extractPhones(snippet);

            results.push({
                source: "bing",
                city,
                title,
                url: link,
                description: snippet,
                urgency: 30,
                emails,
                phones,
                zipcode: null,
            });
        }

        console.log(`?? Bing leads scraped: ${results.length}`);
    } catch (err) {
        console.error("? Bing Error:", err.message);
    }

    return results;
};
