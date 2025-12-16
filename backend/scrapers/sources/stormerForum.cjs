/**
 * STORMERS FORUM SCRAPER
 * ----------------------------------------------------------
 * Scrapes storm repair discussion boards for homeowners
 * asking for roof repair help.
 */

const axios = require("axios");

module.exports = async function stormerForum(city, keyword = "roof") {
    console.log(">> Stormer Forum scrape:", city);

    const url = `https://www.stormersforum.com/search?q=${encodeURIComponent(
        city + " " + keyword
    )}`;

    try {
        const { data: html } = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" },
            timeout: 15000
        });

        const threads = [...html.matchAll(/<a class="thread-title".*?>(.*?)<\/a>/g)];

        return threads.map(t => ({
            source: "stormer_forum",
            city,
            title: t[1].replace(/<.*?>/g, ""),
            url,
            urgency: 45,
            scraped_at: new Date().toISOString()
        }));
    } catch (err) {
        console.log("StormerForum error:", err.message);
        return [];
    }
};
