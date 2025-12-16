/**
 * SOCIAL DEEP SEEKER
 * ------------------------------------------------------
 * Performs deep multi-layer scraping of:
 *  - Indexed Facebook posts
 *  - Public Instagram captions via mirrors
 *  - TikTok transcripts
 */

const axios = require("axios");
const extractEmails = require("../utils/extractEmails.cjs");
const extractPhones = require("../utils/extractPhones.cjs");

module.exports = async function socialDeep(city, category = "roof repair") {
    console.log("?? Social Deep seeker running...");

    let results = [];

    async function scrapeTikTok() {
        try {
            const url =
                "https://tiktokrip.com/api/search?q=" +
                encodeURIComponent(`${city} need roofing repair leak help`);
            const res = await axios.get(url, { timeout: 15000 });

            return (res.data?.data ?? []).map(item => ({
                source: "tiktok",
                city,
                title: item.title || "TikTok Post",
                description: item.desc || "",
                url: item.url || "",
                urgency: 40,
                emails: extractEmails(item.desc || ""),
                phones: extractPhones(item.desc || ""),
                scraped_at: new Date().toISOString()
            }));
        } catch {
            return [];
        }
    }

    async function scrapeInstagram() {
        try {
            const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(
                `${city} instagram roof leak need help`
            )}`;

            const res = await axios.get(searchUrl, {
                headers: { "User-Agent": "Mozilla" }
            });

            const html = res.data.toLowerCase();

            if (!html.includes("instagram")) return [];

            return [
                {
                    source: "instagram",
                    city,
                    title: "Instagram roofing-related post",
                    description: "Detected via Google index",
                    url: searchUrl,
                    urgency: 38,
                    emails: extractEmails(html),
                    phones: extractPhones(html),
                    scraped_at: new Date().toISOString()
                }
            ];
        } catch {
            return [];
        }
    }

    const tiktok = await scrapeTikTok();
    const insta = await scrapeInstagram();

    results.push(...tiktok, ...insta);

    console.log(`? Social Deep collected: ${results.length}`);
    return results;
};
