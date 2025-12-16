/**
 * GOOGLE QUESTIONS SEEKER
 * ------------------------------------------------------
 * Scrapes:
 *  - People Also Ask (PAA)
 *  - Roofing question pages
 */

const axios = require("axios");

module.exports = async function googleQuestions(city, category = "roof repair") {
    console.log("?? Google Questions seeker running...");

    const query = `${city} roofing questions need repair`;
    const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;

    try {
        const res = await axios.get(url, {
            headers: {
                "User-Agent": "Mozilla/5.0"
            }
        });

        const html = res.data.toLowerCase();

        const matches =
            html.match(/<div class="related-question-pair">(.+?)<\/div>/gs) ||
            [];

        const out = matches.map(m => ({
            source: "googleQuestions",
            city,
            title: "Google Question",
            description: m.slice(0, 2000),
            url,
            urgency: 50,
            emails: [],
            phones: [],
            zipcode: null,
            scraped_at: new Date().toISOString()
        }));

        console.log(`? Google Q&A results: ${out.length}`);
        return out;
    } catch {
        return [];
    }
};
