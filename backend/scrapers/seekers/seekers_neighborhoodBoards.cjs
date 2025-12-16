/**
 * NEIGHBORHOOD COMMUNITY BOARDS SEEKER
 * ------------------------------------------------------
 * Reads Google-indexed neighborhood discussion boards:
 *  - HOA portals
 *  - Local city forums
 *  - Community bulletin boards
 */

const playwrightScraper = require("../playwright/playwrightScraper.cjs");

module.exports = async function neighborhoodBoards(city) {
    console.log("?? Neighborhood Boards seeker running...");

    const query = `"${city}" "roof leak" "board" OR "HOA" OR "community forum"`;

    const url =
        "https://www.google.com/search?q=" + encodeURIComponent(query);

    const page = await playwrightScraper(url);
    if (!page.success) return [];

    return [
        {
            source: "neighborhood-board",
            city,
            title: page.title || "Neighborhood Board Post",
            description: page.html.slice(0, 2000),
            url,
            urgency: 55,
            emails: page.emails,
            phones: page.phones,
            scraped_at: new Date().toISOString()
        }
    ];
};
