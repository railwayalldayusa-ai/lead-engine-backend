/**
 * SEEKERS: REDDIT SCRAPER
 * ------------------------------------------------------
 * Captures homeowner need posts from:
 *  - r/Roofing
 *  - r/HomeImprovement
 *  - r/Homeowners
 *  - r/Insurance
 *  - r/StormDamage
 *
 * Uses public Reddit .json views (no API auth).
 */

const axios = require("axios");

const SUBS = [
    "Roofing",
    "HomeImprovement",
    "Homeowners",
    "Insurance",
    "StormDamage"
];

const NEED_SIGNS = [
    "roof leak",
    "need roofer",
    "hail damage",
    "storm damage",
    "water coming",
    "emergency leak",
    "need repair",
    "insurance claim",
    "wind damage",
    "estimate",
    "quotes"
];

module.exports = async function seekersReddit(city, category = "roof repair") {
    console.log("?? Reddit seeker running...");

    let results = [];

    for (const sub of SUBS) {
        const url = `https://www.reddit.com/r/${sub}/search.json?q=${encodeURIComponent(
            `${city} roof leak OR storm damage OR need roofer`
        )}&restrict_sr=1&sort=new`;

        try {
            console.log(`?? Reddit search: /r/${sub}`);

            const res = await axios.get(url, {
                headers: { "User-Agent": "Mozilla/5.0" },
                timeout: 15000
            });

            const posts = res.data?.data?.children ?? [];
            if (!posts.length) continue;

            for (const p of posts) {
                const post = p.data;
                const title = post.title?.toLowerCase() ?? "";
                const body = post.selftext?.toLowerCase() ?? "";

                const text = `${title} ${body}`;

                // Check for true need
                const isNeed = NEED_SIGNS.some(k => text.includes(k));
                if (!isNeed) continue;

                // Avoid contractor ads
                const avoid =
                    text.includes("my roofing company") ||
                    text.includes("we offer roofing services") ||
                    text.includes("licensed roofer available") ||
                    text.includes("call us for roofing");

                if (avoid) continue;

                results.push({
                    source: "reddit",
                    city,
                    category,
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
            console.log(`? Reddit error in /r/${sub}:`, err.message);
        }
    }

    console.log(`? Reddit seeker collected: ${results.length} leads`);
    return results;
};
