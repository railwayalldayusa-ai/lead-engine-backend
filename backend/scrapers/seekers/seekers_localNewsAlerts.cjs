/**
 * LOCAL NEWS ALERTS SEEKER
 * ------------------------------------------------------
 * Detects local news mentions of:
 *  - storm damage
 *  - roof collapses
 *  - emergency repairs
 *  - hail storm impact areas
 */

const axios = require("axios");

module.exports = async function localNewsAlerts(city) {
    console.log("?? Local News Alerts seeker running...");

    const url =
        "https://www.google.com/search?q=" +
        encodeURIComponent(`${city} roof damage news emergency hail leak`);

    try {
        const res = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        const html = res.data.toLowerCase();

        const keywords = ["roof", "leak", "hail", "storm", "damage"];
        const found = keywords.some(k => html.includes(k));

        if (!found) return [];

        const result = [
            {
                source: "local-news",
                city,
                title: "Local News: Roof Damage Indicator",
                description: html.slice(0, 2000),
                url,
                urgency: 80,
                emails: [],
                phones: [],
                scraped_at: new Date().toISOString()
            }
        ];

        console.log("? Local news alert seeker: 1 lead");
        return result;
    } catch {
        return [];
    }
};
