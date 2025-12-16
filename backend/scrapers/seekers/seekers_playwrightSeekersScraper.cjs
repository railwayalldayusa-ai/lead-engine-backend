/**
 * PLAYWRIGHT SEEKERS SCRAPER (General-purpose)
 * ------------------------------------------------------
 * Used for scraping:
 *  - Public forums
 *  - Q&A pages
 *  - Community help sites
 *  - Any page where homeowners post roofing needs
 */

const playwrightScraper = require("../playwright/playwrightScraper.cjs");

module.exports = async function playwrightSeekers(keyword) {
    console.log("?? Playwright seekers scanning:", keyword);

    const urls = [
        `https://www.google.com/search?q=${encodeURIComponent(
            `"${keyword}" "roof leak" help"`
        )}`,
        `https://www.google.com/search?q=${encodeURIComponent(
            `"${keyword}" "need roofer"`
        )}`
    ];

    let results = [];

    for (const url of urls) {
        const page = await playwrightScraper(url);
        if (!page.success) continue;

        results.push({
            source: "playwright-seeker",
            title: page.title,
            description: page.html.slice(0, 1500),
            url,
            urgency: 40,
            emails: page.emails,
            phones: page.phones,
            scraped_at: new Date().toISOString()
        });
    }

    console.log(`? Playwright seekers collected: ${results.length}`);
    return results;
};
