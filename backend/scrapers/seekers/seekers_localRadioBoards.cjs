/**
 * LOCAL RADIO BOARDS SEEKER
 * ------------------------------------------------------
 * Searches indexed radio station comment boards:
 *  - storm call-ins
 *  - emergency home repair requests
 *  - roof leak reports during storms
 */

const playwrightScraper = require("../playwright/playwrightScraper.cjs");

module.exports = async function localRadioBoards(city) {
    console.log("?? Local Radio Boards seeker running...");

    const url =
        "https://www.google.com/search?q=" +
        encodeURIComponent(`${city} radio station storm roof leak need help`);

    const page = await playwrightScraper(url);

    if (!page.success) return [];

    const result = [
        {
            source: "local-radio",
            city,
            title: page.title || "Radio Board Call-In",
            description: page.html.slice(0, 2000),
            url,
            urgency: 45,
            emails: page.emails,
            phones: page.phones,
            scraped_at: new Date().toISOString()
        }
    ];

    console.log("? Local radio boards seeker: 1 lead");
    return result;
};
