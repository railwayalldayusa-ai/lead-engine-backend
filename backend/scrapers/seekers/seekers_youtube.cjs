/**
 * YOUTUBE SEEKER SCRAPER
 * ---------------------------------------------------------------
 * Mines YouTube comments related to roof leaks, storm damage,
 * hail repairs, insurance claims, tree impact damage, etc.
 *
 * This scraper:
 *  - Requires NO YouTube API key
 *  - Uses a lightweight public HTML mirror for comments
 *  - Detects actionable homeowner problems
 *  - Extracts emails + phones
 *
 */

const axios = require("axios");
const extractEmails = require("../utils/extractEmails.cjs");
const extractPhones = require("../utils/extractPhones.cjs");
const { randomUUID } = require("crypto");

// Video search queries
const QUERY_LIST = [
    "roof leak repair",
    "hail damage roof",
    "emergency roof repair",
    "storm roof damage",
    "insurance roof claim denied",
    "tree fell on roof homeowner"
];

// Signals of urgent homeowner need
const NEED_KEYWORDS = [
    "leak",
    "roof leak",
    "water coming in",
    "storm damage",
    "hail damage",
    "tree fell",
    "insurance denied",
    "need a roofer",
    "recommend roofer",
    "roof collapse",
    "urgent",
    "emergency repair"
];

module.exports = async function seekers_youtube(city, category = "roofing") {
    console.log("?? YouTube seeker starting...");

    let results = [];

    for (const query of QUERY_LIST) {
        const searchUrl =
            "https://yewtu.be/search?q=" + encodeURIComponent(query);

        console.log(`?? Searching YouTube for: ${query}`);

        let videoIds = [];

        try {
            const html = (
                await axios.get(searchUrl, {
                    headers: { "User-Agent": "Mozilla/5.0" }
                })
            ).data;

            const regex = /\/watch\?v=([a-zA-Z0-9_\-]{6,})/g;
            let m;
            while ((m = regex.exec(html)) !== null) {
                videoIds.push(m[1]);
            }

            videoIds = [...new Set(videoIds)].slice(0, 5); // Limit 5 vids/query
        } catch (err) {
            console.log("? YouTube search error:", err.message);
            continue;
        }

        // Scrape comments for each video
        for (const vid of videoIds) {
            const commentsUrl = `https://yewtu.be/watch?v=${vid}`;

            console.log(`?? Scraping comments for video ${vid}`);

            try {
                const html = (
                    await axios.get(commentsUrl, {
                        headers: { "User-Agent": "Mozilla/5.0" }
                    })
                ).data;

                const commentRegex =
                    /<div class="comment-content">([\s\S]*?)<\/div>/g;

                let hit;
                while ((hit = commentRegex.exec(html)) !== null) {
                    const raw = hit[1].replace(/<.*?>/g, " ").trim();
                    const text = raw.toLowerCase();

                    const isNeed = NEED_KEYWORDS.some(k =>
                        text.includes(k)
                    );

                    if (!isNeed) continue;

                    results.push({
                        id: randomUUID(),
                        source: "youtube",
                        city,
                        title: "YouTube Comment",
                        description: raw,
                        url: commentsUrl,
                        urgency: 70,
                        emails: extractEmails(raw),
                        phones: extractPhones(raw),
                        zipcode: null,
                        scraped_at: new Date().toISOString()
                    });
                }
            } catch (err) {
                console.log(`? YouTube comments error (${vid}):`, err.message);
            }
        }
    }

    console.log(`?? YouTube seeker leads collected: ${results.length}`);
    return results;
};
