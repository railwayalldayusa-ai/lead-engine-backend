/**
 * MANTA QUESTIONS SEEKER
 * ------------------------------------------------------
 * Not scraping business listings — only
 * detected questions from homeowners posting
 * requests for roof repair or advice.
 */

const axios = require("axios");

module.exports = async function mantaQuestions(city) {
    console.log("?? Manta Questions seeker running...");

    const url =
        "https://www.google.com/search?q=" +
        encodeURIComponent(`${city} roof repair question site:manta.com`);

    try {
        const res = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        const html = res.data.toLowerCase();

        const matches =
            html.includes("roof") ||
            html.includes("leak") ||
            html.includes("hail");

        if (!matches) return [];

        const result = [
            {
                source: "manta-questions",
                city,
                title: "Manta Homeowner Question",
                description: html.slice(0, 2000),
                url,
                urgency: 40,
                emails: [],
                phones: [],
                scraped_at: new Date().toISOString()
            }
        ];

        console.log("? Manta questions seeker: 1 lead");
        return result;
    } catch {
        return [];
    }
};
