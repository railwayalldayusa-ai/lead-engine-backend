/**
 * NEXTDOOR SEEKER SCRAPER
 * ------------------------------------------------------
 * Uses Playwright to scrape public Nextdoor search pages.
 */

const playwrightScraper = require("../playwright/playwrightScraper.cjs");

module.exports = async function nextdoorSeekers(city, category = "roof repair") {
    console.log("?? NextDoor seeker running...");

    const url = `https://nextdoor.com/search/?query=${encodeURIComponent(
        `${city} ${category}`
    )}`;

    let results = [];

    const page = await playwrightScraper(url);
    if (!page.success) return [];

    for (const link of page.links) {
        if (!link.includes("/post/")) continue;

        const post = await playwrightScraper(link);
        if (!post.success) continue;

        const txt = post.html.toLowerCase();

        const signal = /(repair|estimate|contractor|hail|storm|leak)/i.test(txt);
        if (!signal) continue;

        results.push({
            source: "nextdoor",
            city,
            title: post.title || "NextDoor Post",
            description: txt.slice(0, 1500),
            url: link,
            urgency: 85,
            emails: post.emails,
            phones: post.phones,
            zipcode: null,
            scraped_at: new Date().toISOString()
        });
    }

    console.log(`? NextDoor seeker found: ${results.length} leads`);
    return results;
};
