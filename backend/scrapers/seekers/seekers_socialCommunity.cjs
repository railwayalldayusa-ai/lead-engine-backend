/**
 * SOCIAL COMMUNITY SEEKER
 * ------------------------------------------------------
 * Searches social comment sections via Google:
 *  - Facebook public threads
 *  - YouTube public comments
 *  - Reddit mirrors
 */

const playwrightScraper = require("../playwright/playwrightScraper.cjs");

module.exports = async function socialCommunity(city) {
    console.log("?? Social Community seeker running...");

    const query =
        `"${city}" ("roof leak" OR "roof repair" OR "hail damage") ("facebook" OR "youtube" OR "reddit")`;

    const url = `https://www.google.com/search?q=${encodeURIComponent(query)}`;

    const page = await playwrightScraper(url);
    if (!page.success) return [];

    return [
        {
            source: "social-community",
            city,
            title: page.title || "Social Roof Discussion",
            description: page.html.slice(0, 2000),
            url,
            urgency: 62,
            emails: page.emails,
            phones: page.phones,
            scraped_at: new Date().toISOString()
        }
    ];
};
