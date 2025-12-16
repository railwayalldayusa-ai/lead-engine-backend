/**
 * QUORA ROOFING QUESTIONS SEEKER
 * ------------------------------------------------------
 * Scrapes Quora roofing-related homeowner questions.
 */

const axios = require("axios");

module.exports = async function quoraSeekers(city) {
    console.log("?? Quora seeker running...");

    const url =
        "https://www.google.com/search?q=" +
        encodeURIComponent(`${city} roof repair question site:quora.com`);

    try {
        const res = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        const html = res.data.toLowerCase();

        const keywords = ["roof", "leak", "hail", "estimate", "contractor"];

        if (!keywords.some(k => html.includes(k))) return [];

        return [
            {
                source: "quora",
                city,
                title: "Quora Roofing Question",
                description: html.slice(0, 2000),
                url,
                urgency: 52,
                emails: [],
                phones: [],
                scraped_at: new Date().toISOString()
            }
        ];
    } catch {
        return [];
    }
};
