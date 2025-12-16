/**
 * NEXTDOOR PUBLIC SCRAPER (non-login)
 * ------------------------------------------------------
 * Uses Google indexing to pull public Nextdoor posts,
 * which avoids login and blocking issues.
 */

const playwrightScraper = require("../playwright/playwrightScraper.cjs");

module.exports = async function nextdoorPublic(city) {
    console.log("?? NextDoor Public seeker running...");

    const query = `"${city}" "Nextdoor" "roof" OR "leak" OR "hail"`;

    const url =
        "https://www.google.com/search?q=" + encodeURIComponent(query);

    const page = await playwrightScraper(url);
    if (!page.success) return [];

    return [
        {
            source: "nextdoor-public",
            city,
            title: page.title || "NextDoor Public Post",
            description: page.html.slice(0, 2000),
            url,
            urgency: 78,
            emails: page.emails,
            phones: page.phones,
            scraped_at: new Date().toISOString()
        }
    ];
};
