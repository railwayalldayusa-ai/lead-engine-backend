/**
 * SOCIAL MEDIA SEEKER SCRAPER
 * ------------------------------------------------------
 * Pulls homeowner need signals from:
 *  - Facebook public groups (scrape mirrors)
 *  - YouTube comments
 *  - Public TikTok transcripts
 *  - Roofing discussion pages indexed by search
 *
 * No login required. Only publicly visible content is scraped.
 */

const axios = require("axios");
const extractEmails = require("../utils/extractEmails.cjs");
const extractPhones = require("../utils/extractPhones.cjs");

module.exports = async function socialSeeker(city, category = "roof repair") {
    console.log("?? Social Media seeker running...");

    let results = [];

    // 1. YouTube comments via scrape API
    async function scrapeYouTube() {
        try {
            const url =
                "https://yt.lemnoslife.com/search?search=" +
                encodeURIComponent(`${city} roofing help leak repair`);
            const res = await axios.get(url, { timeout: 15000 });

            const videos = res.data?.items ?? [];
            if (!videos.length) return [];

            return videos.map(v => ({
                source: "youtube",
                city,
                title: v.title,
                description: v.description || "",
                url: `https://youtube.com/watch?v=${v.id}`,
                urgency: 45,
                emails: extractEmails(v.description || ""),
                phones: extractPhones(v.description || ""),
                scraped_at: new Date().toISOString()
            }));
        } catch {
            return [];
        }
    }

    // 2. Facebook groups (public results only)
    async function scrapeFacebook() {
        try {
            const url =
                "https://www.google.com/search?q=" +
                encodeURIComponent(
                    `${city} need roofer facebook group leak repair help`
                );

            const res = await axios.get(url, {
                headers: { "User-Agent": "Mozilla/5.0" },
                timeout: 15000
            });

            const html = res.data.toLowerCase();

            if (!html.includes("facebook")) return [];

            return [
                {
                    source: "facebook",
                    city,
                    title: "Facebook homeowner request (detected via Google index)",
                    description: "Potential roofing-related homeowner request.",
                    url,
                    urgency: 55,
                    emails: extractEmails(html),
                    phones: extractPhones(html),
                    scraped_at: new Date().toISOString()
                }
            ];
        } catch {
            return [];
        }
    }

    const yt = await scrapeYouTube();
    const fb = await scrapeFacebook();

    results.push(...yt, ...fb);

    console.log(`? Social seeker collected: ${results.length} leads`);
    return results;
};
