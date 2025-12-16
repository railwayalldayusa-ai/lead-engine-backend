/**
 * HOUZZ QUESTIONS SEEKER
 * ------------------------------------------------------
 * Pulls homeowners asking roofing repair questions
 * from indexed Houzz Q&A posts.
 */

const axios = require("axios");

module.exports = async function houzzQuestions(city) {
    console.log("?? Houzz Questions seeker running...");

    const url =
        "https://www.google.com/search?q=" +
        encodeURIComponent(`${city} roof question site:houzz.com`);

    try {
        const res = await axios.get(url, {
            headers: { "User-Agent": "Mozilla/5.0" }
        });

        const html = res.data.toLowerCase();

        const results = [];

        if (html.includes("roof")) {
            results.push({
                source: "houzz-questions",
                city,
                title: "Houzz Roofing Question",
                description: html.slice(0, 2000),
                url,
                urgency: 48,
                emails: [],
                phones: [],
                scraped_at: new Date().toISOString()
            });
        }

        console.log(`? Houzz Q&A seeker: ${results.length} leads`);
        return results;
    } catch {
        return [];
    }
};
