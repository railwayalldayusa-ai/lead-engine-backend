/**
 * TWITTER/X MIRROR SCRAPER
 * ------------------------------------------------------
 * Scrapes mirrored X/Twitter content without API using:
 *  - Nitter
 *  - NoAuth scraping
 */

const axios = require("axios");

module.exports = async function twitterMirror(city) {
    console.log("?? Twitter/X seeker running...");

    const url =
        `https://nitter.net/search?f=tweets&q=${encodeURIComponent(
            city + " roof leak OR hail damage OR need roofer"
        )}`;

    try {
        const res = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        const html = res.data;

        const regex = /<span class="tweet-content[^>]*>([\s\S]*?)<\/span>/g;

        let results = [];
        let hit;

        while ((hit = regex.exec(html)) !== null) {
            const text = hit[1].replace(/<.*?>/g, "");

            const sigs = [
                "roof leak",
                "hail damage",
                "tree fell",
                "need roofer",
                "water coming"
            ];

            if (sigs.some(s => text.toLowerCase().includes(s))) {
                results.push({
                    source: "twitter-mirror",
                    city,
                    title: text.slice(0, 120),
                    description: text,
                    url,
                    urgency: 88,
                    emails: [],
                    phones: [],
                    scraped_at: new Date().toISOString()
                });
            }
        }

        console.log(`? Twitter/X seeker: ${results.length} leads`);
        return results;
    } catch {
        return [];
    }
};
