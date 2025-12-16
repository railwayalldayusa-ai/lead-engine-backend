/**
 * SOCIAL SCRAPER — PUBLIC MODE
 * ------------------------------------------------------
 * Scans publicly available:
 *   - Facebook posts (via HTML mirrors)
 *   - YouTube comments
 *   - Instagram hashtag pages
 *   - TikTok search
 *
 * No API keys required.
 */

const axios = require("axios");
const extractEmails = require("../utils/extractEmails.cjs");
const extractPhones = require("../utils/extractPhones.cjs");
const playwrightScraper = require("../playwright/playwrightScraper.cjs");

module.exports = async function socialScraper(city, category = "roof repair") {
    console.log("?? Social Media seeker running...");

    const keyword = `${city} ${category}`.toLowerCase();
    let results = [];

    async function scrapeYouTube() {
        try {
            const url =
                "https://yt.lemnoslife.com/noKey/videos?part=snippet&q=" +
                encodeURIComponent(keyword);

            const { data } = await axios.get(url, { timeout: 15000 });
            if (!data?.items) return [];

            return data.items.map(v => ({
                source: "youtube",
                title: v.snippet.title,
                description: v.snippet.description,
                url: "https://youtube.com/watch?v=" + v.id.videoId,
                city,
                category,
                urgency: 40,
                emails: extractEmails(v.snippet.description),
                phones: extractPhones(v.snippet.description),
                scraped_at: new Date().toISOString()
            }));
        } catch (err) {
            console.log("YouTube error:", err.message);
            return [];
        }
    }

    async function scrapeFacebook() {
        try {
            const searchUrl =
                "https://mbasic.facebook.com/search/posts/?q=" +
                encodeURIComponent(keyword);

            const page = await playwrightScraper(searchUrl);
            const html = page.html.toLowerCase();

            const posts = html
                .split("/story.php?")
                .slice(1)
                .map(x => ({
                    source: "facebook",
                    title: "Facebook Post",
                    description: x.slice(0, 500),
                    url: "https://facebook.com/story.php?" + x.split('"')[0],
                    city,
                    category,
                    urgency: 45,
                    emails: extractEmails(x),
                    phones: extractPhones(x),
                    scraped_at: new Date().toISOString()
                }));

            return posts;
        } catch (err) {
            console.log("Facebook scrape error:", err.message);
            return [];
        }
    }

    async function scrapeTikTok() {
        try {
            const url =
                "https://www.tiktok.com/search?q=" + encodeURIComponent(keyword);
            const page = await playwrightScraper(url);

            return page.links
                .filter(l => l.includes("/video/"))
                .map(l => ({
                    source: "tiktok",
                    title: "TikTok mention",
                    description: "TikTok video referencing search term.",
                    url: l,
                    city,
                    category,
                    urgency: 35,
                    emails: page.emails,
                    phones: page.phones,
                    scraped_at: new Date().toISOString()
                }));
        } catch (err) {
            console.log("TikTok scrape error:", err.message);
            return [];
        }
    }

    const yt = await scrapeYouTube();
    const fb = await scrapeFacebook();
    const tk = await scrapeTikTok();

    results = [...yt, ...fb, ...tk];

    console.log(`?? Social scraper found: ${results.length} leads`);
    return results;
};
