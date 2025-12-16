/**
 * LOCAL FACEBOOK GROUPS SEEKER (INDEXED ONLY)
 * ------------------------------------------------------
 * We do NOT access Facebook directly.
 * We scrape Google-indexed public group posts.
 */

const axios = require("axios");
const extractPhones = require("../utils/extractPhones.cjs");
const extractEmails = require("../utils/extractEmails.cjs");

module.exports = async function localFacebook(city) {
    console.log("?? Local Facebook Groups seeker running...");

    const url =
        "https://www.google.com/search?q=" +
        encodeURIComponent(`${city} facebook group roof leak help`);

    try {
        const res = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        const html = res.data.toLowerCase();

        if (!html.includes("facebook")) return [];

        const result = [
            {
                source: "facebook-groups",
                city,
                title: "Facebook Group Roofing Post",
                description: html.slice(0, 2000),
                url,
                urgency: 70,
                emails: extractEmails(html),
                phones: extractPhones(html),
                scraped_at: new Date().toISOString()
            }
        ];

        console.log("? Facebook Groups seeker: 1 lead");
        return result;
    } catch {
        return [];
    }
};
