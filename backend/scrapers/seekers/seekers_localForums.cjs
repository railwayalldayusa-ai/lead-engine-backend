/**
 * LOCAL FORUMS SEEKER
 * ------------------------------------------------------
 * Scrapes Google-indexed discussion threads from:
 *  - city-data.com
 *  - homeownershub.com
 *  - doityourself.com
 *  - quora
 */

const playwrightScraper = require("../playwright/playwrightScraper.cjs");

module.exports = async function localForums(city) {
    console.log("?? Local Forums seeker running...");

    const queries = [
        `"${city}" "roof leak" "forum"`,
        `"${city}" "hail damage" "discussion"`,
        `"${city}" "need roofer" "advice"`
    ];

    let results = [];

    for (const q of queries) {
        const url = `https://www.google.com/search?q=${encodeURIComponent(q)}`;

        const page = await playwrightScraper(url);
        if (!page.success) continue;

        results.push({
            source: "local-forums",
            city,
            title: page.title || "City Forum Thread",
            description: page.html.slice(0, 2000),
            url,
            urgency: 58,
            emails: page.emails,
            phones: page.phones,
            scraped_at: new Date().toISOString()
        });
    }

    console.log(`? Local forums seeker: ${results.length} leads`);
    return results;
};
