/**
 * GOOGLE BUSINESS SCRAPER — STEALTH VERSION (NO CAPTCHA)
 * ------------------------------------------------------
 * Uses DuckDuckGo HTML wrapper to extract Google results
 * without triggering Google anti-bot systems.
 *
 * Returns roofing contractor business leads:
 *  - name
 *  - url
 *  - description snippet
 *  - emails (best-effort extraction)
 *  - phones (best-effort extraction)
 */

const axios = require("axios");
const extractEmails = require("./utils/extractEmails.cjs");
const extractPhones = require("./utils/extractPhones.cjs");

module.exports = async function googleScraper(city, category) {
    console.log("?? Google (stealth) scraping:", city, category);

    const query = `${city} ${category} contractor`;

    const url = "https://html.duckduckgo.com/html/";

    let results = [];

    try {
        // ------------------------------------------------------------
        // DuckDuckGo HTML search (safe mirror ? no CAPTCHA)
        // ------------------------------------------------------------
        const res = await axios.post(
            url,
            new URLSearchParams({ q: query }),
            {
                headers: {
                    "User-Agent":
                        "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
                    "Content-Type":
                        "application/x-www-form-urlencoded",
                },
                timeout: 20000
            }
        );

        const html = res.data;

        // ------------------------------------------------------------
        // Extract search results
        // ------------------------------------------------------------
        const blockRegex =
            /<a rel="nofollow" class="result__a" href="([^"]+)".*?>(.*?)<\/a>[\s\S]*?<a.*?class="result__snippet".*?>(.*?)<\/a>/g;

        let match;

        while ((match = blockRegex.exec(html)) !== null) {
            const link = match[1];
            const title = match[2].replace(/<[^>]+>/g, "").trim();
            const snippet =
                match[3].replace(/<[^>]+>/g, "").trim().slice(0, 300);

            // Skip irrelevant results
            if (!title) continue;
            if (!/(roof|contractor|repair|leak|hail|storm)/i.test(title))
                continue;

            // Extract any contacts inside snippet text
            const emails = extractEmails(snippet);
            const phones = extractPhones(snippet);

            results.push({
                source: "google-stealth",
                city,
                title,
                url: link,
                description: snippet,
                urgency: 40,
                emails,
                phones,
                zipcode: null
            });
        }

        console.log(`?? Google (stealth) leads scraped: ${results.length}`);
    } catch (err) {
        console.error("? Google Stealth Error:", err.message);
    }

    return results;
};
