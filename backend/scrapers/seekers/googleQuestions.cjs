/**
 * GOOGLE QUESTIONS SEEKER (PAA + Q&A Signals)
 * ------------------------------------------------------
 * Scrapes:
 *   - Google “People Also Ask”
 *   - Roofing question boxes
 *   - Q&A content fragments containing need signals
 */

const axios = require("axios");

module.exports = async function googleQuestionsScraper(city, keywords = []) {
    console.log("?? Google Q&A seeker running...");

    const query = `${city} roof repair questions`;
    const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;

    let results = [];

    try {
        const res = await axios.get(url, {
            headers: {
                "User-Agent":
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
            },
            timeout: 15000
        });

        const html = res.data.toLowerCase();

        // Google PAA question blocks
        const matches =
            html.match(/<div class="related-question-pair">(.+?)<\/div>/gs) || [];

        for (const m of matches) {
            // “NEED” signals inside the question text
            if (/(estimate|contractor|repair|hail|storm|leak)/i.test(m)) {
                results.push({
                    source: "googleQuestions",
                    city,
                    title: "Google PAA Q&A",
                    description: m.slice(0, 2000),
                    url,
                    urgency: 50,
                    emails: [],
                    phones: [],
                    zipcode: null
                });
            }
        }
    } catch (err) {
        console.error("Google Q&A seeker error:", err.message);
    }

    return results;
};
