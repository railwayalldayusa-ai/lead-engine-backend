/**
 * ADVANCED FORUM SEEKER SCRAPER
 * ------------------------------------------------------
 * Searches forums for emergency roof requests, leaks,
 * storm damage, and immediate repair questions.
 */

const playwrightScraper = require("../playwright/playwrightScraper.cjs");

module.exports = async function forumAdvanced(city) {
    console.log("?? Forum Advanced seeker running...");

    const queries = [
        `"${city}" "roof leak" "need help"`,
        `"${city}" "roofing question"`,
        `"${city}" "hail damage" "repair"`,
        `"${city}" "emergency roof leak"`
    ];

    let results = [];

    for (const q of queries) {
        const url =
            "https://www.google.com/search?q=" + encodeURIComponent(q);

        const page = await playwrightScraper(url);
        if (!page.success) continue;

        results.push({
            source: "forum-advanced",
            city,
            title: page.title || "Forum Result",
            description: page.html.slice(0, 2000),
            url,
            urgency: 60,
            emails: page.emails,
            phones: page.phones,
            scraped_at: new Date().toISOString()
        });
    }

    console.log(`? Forum Advanced found: ${results.length}`);
    return results;
};
