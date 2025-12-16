/**
 * HOMEOWNER BOARDS SEEKER
 * ------------------------------------------------------
 * Scrapes indexed homeowner boards for roof repair
 * questions, leak emergencies, storm issues, etc.
 */

const axios = require("axios");
const playwrightScraper = require("../playwright/playwrightScraper.cjs");

module.exports = async function homeownerBoards(city) {
    console.log("?? Homeowner Boards seeker running...");

    const queries = [
        `"${city}" "roof leak" "homeowners board"`,
        `"${city}" "hail damage" "forum"`,
        `"${city}" "need roofer" "discussion"`,
        `"${city}" "storm roof damage" "advice"`
    ];

    let results = [];

    for (const q of queries) {
        const url = `https://www.google.com/search?q=${encodeURIComponent(q)}`;

        try {
            const page = await playwrightScraper(url);
            if (!page.success) continue;

            results.push({
                source: "homeowner-boards",
                city,
                title: page.title || "Homeowner Forum",
                description: page.html.slice(0, 2000),
                url,
                urgency: 55,
                emails: page.emails,
                phones: page.phones,
                scraped_at: new Date().toISOString()
            });
        } catch {}
    }

    console.log(`? Homeowner boards found: ${results.length}`);
    return results;
};
