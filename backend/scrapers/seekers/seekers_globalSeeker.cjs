/**
 * GLOBAL SEEKER SCRAPER
 * ------------------------------------------------------
 * Scans non-US English pages for roofing requests.
 * Supports worldwide expansion.
 */

const axios = require("axios");
const extractEmails = require("../utils/extractEmails.cjs");
const extractPhones = require("../utils/extractPhones.cjs");

module.exports = async function globalSeeker(city) {
    console.log("?? Global seeker running...");

    const languages = ["en", "es", "fr", "pt", "de", "it"];

    let results = [];

    for (const lang of languages) {
        const url =
            "https://www.google.com/search?hl=" +
            lang +
            "&q=" +
            encodeURIComponent(`${city} roof leak need repair`);

        try {
            const res = await axios.get(url, {
                headers: { "User-Agent": "Mozilla/5.0" }
            });

            const html = res.data.toLowerCase();

            if (!html.includes("roof")) continue;

            results.push({
                source: "global-seeker",
                city,
                language: lang,
                title: `Roofing request (${lang})`,
                description: html.slice(0, 2000),
                url,
                urgency: 42,
                emails: extractEmails(html),
                phones: extractPhones(html),
                scraped_at: new Date().toISOString()
            });
        } catch {}
    }

    console.log(`? Global seeker collected: ${results.length}`);
    return results;
};
