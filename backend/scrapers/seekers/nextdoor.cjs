/**
 * NEXTDOOR SEEKER SCRAPER — PUBLIC MODE
 * ------------------------------------------------------
 * Scans public NextDoor search results for homeowner posts.
 * Uses your shared Playwright engine to extract:
 *   - Title
 *   - Full HTML
 *   - Emails
 *   - Phones
 *   - Links
 */

const playwrightScraper = require("../playwright/playwrightScraper.cjs");

module.exports = async function nextdoorScraper(city, category = "roof repair") {
    console.log("?? NextDoor seeker running...");

    const query = `${city} ${category}`;
    const url = `https://nextdoor.com/search/?query=${encodeURIComponent(query)}`;

    let results = [];

    try {
        const initial = await playwrightScraper(url);

        if (!initial.success || !initial.links?.length) {
            console.log("? No NextDoor links found.");
            return [];
        }

        for (const link of initial.links) {
            if (!link.includes("/post/")) continue;

            const post = await playwrightScraper(link);
            if (!post.success) continue;

            const text = (post.html || "").toLowerCase();

            const match = /(estimate|contractor|repair|hail|storm|leak|urgent|emergency)/i.test(text);
            if (!match) continue;

            results.push({
                source: "nextdoor",
                city,
                title: post.title || "NextDoor Post",
                description: post.html?.slice(0, 2000) || "",
                url: link,
                urgency: 85,
                emails: post.emails || [],
                phones: post.phones || [],
                zipcode: null,
                scraped_at: new Date().toISOString()
            });
        }
    } catch (err) {
        console.error("NextDoor seeker error:", err.message);
    }

    console.log(`?? NextDoor leads scraped: ${results.length}`);
    return results;
};
