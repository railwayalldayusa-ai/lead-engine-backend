/**
 * TWITTER BUSINESS SCRAPER (via Nitter)
 * ----------------------------------------------------------
 * Searches roofing business tweets for public contact info.
 */

const axios = require("axios");

module.exports = async function twitterBiz(city, keyword = "roofing") {
    console.log(">> Twitter Biz scan:", city);

    const url = `https://nitter.net/search?f=users&q=${encodeURIComponent(
        city + " " + keyword
    )}`;

    try {
        const { data: html } = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" },
            timeout: 15000
        });

        const matches = [...html.matchAll(/class="username">(.*?)<\/a>/g)];

        return matches.slice(0, 10).map(m => ({
            source: "twitter_business",
            city,
            handle: m[1],
            url,
            scraped_at: new Date().toISOString()
        }));
    } catch (err) {
        console.log("Twitter Biz error:", err.message);
        return [];
    }
};
