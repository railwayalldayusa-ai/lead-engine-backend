/**
 * LOCAL BULLETIN SEEKER
 * ------------------------------------------------------
 * Finds smaller local bulletin boards indexed by Google:
 *  - HOA boards
 *  - small community forums
 *  - local repair groups
 */

const playwrightScraper = require("../playwright/playwrightScraper.cjs");

module.exports = async function localBulletin(city) {
    console.log("?? Local Bulletin seeker running...");

    const url =
        "https://www.google.com/search?q=" +
        encodeURIComponent(`${city} community board roof leak need help`);

    const page = await playwrightScraper(url);

    if (!page.success) {
        return [];
    }

    const result = [
        {
            source: "local-bulletin",
            city,
            title: page.title || "Local Bulletin Result",
            description: page.html.slice(0, 2000),
            url,
            urgency: 50,
            emails: page.emails,
            phones: page.phones,
            scraped_at: new Date().toISOString()
        }
    ];

    console.log("? Local bulletin seeker complete: 1 lead");
    return result;
};
