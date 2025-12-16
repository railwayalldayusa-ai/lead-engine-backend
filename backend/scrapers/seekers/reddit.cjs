/**
 * REDDIT SEEKER SCRAPER
 * ------------------------------------------------------
 * Searches Reddit subs for homeowners requesting help:
 *   r/Roofing
 *   r/HomeImprovement
 *   r/Homeowners
 *   r/Insurance
 *   r/StormDamage
 *
 * Filters posts based on NEED keywords only.
 */

const axios = require("axios");

const SUBS = [
    "Roofing",
    "HomeImprovement",
    "Homeowners",
    "Insurance",
    "StormDamage"
];

const KEYWORDS = [
    "estimate",
    "hail",
    "storm",
    "contractor",
    "repair",
    "leak",
    "damage",
    "roofer",
    "roofing",
    "need help",
    "recommend roofer",
    "water coming"
];

module.exports = async function redditScraper(city, category = "roof") {
    console.log("?? Reddit seeker running...");

    let results = [];

    for (const sub of SUBS) {
        const url = `https://www.reddit.com/r/${sub}/search.json?q=${encodeURIComponent(city + " " + category)}&restrict_sr=1&sort=new`;

        try {
            const res = await axios.get(url, {
                headers: { "User-Agent": "Mozilla/5.0" }
            });

            const posts = res.data?.data?.children || [];

            for (const p of posts) {
                const post = p.data;
                const text = ((post.selftext || "") + " " + (post.title || "")).toLowerCase();

                // Must contain a NEED signal
                if (!KEYWORDS.some(k => text.includes(k))) continue;

                results.push({
                    source: "reddit",
                    city,
                    title: post.title,
                    description: post.selftext || "",
                    url: "https://reddit.com" + post.permalink,
                    urgency: 65,
                    emails: [],
                    phones: [],
                    zipcode: null,
                    scraped_at: new Date().toISOString()
                });
            }
        } catch (err) {
            console.error("Reddit error:", err.message);
        }
    }

    console.log(`?? Reddit leads scraped: ${results.length}`);
    return results;
};
