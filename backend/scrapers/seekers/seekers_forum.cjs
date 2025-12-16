/**
 * SEEKERS: FORUM SCRAPER
 * ------------------------------------------------------
 * Uses Google search + direct forum extraction to find
 * *homeowner repair requests* on:
 *  - Reddit (public pages)
 *  - Quora
 *  - HomeOwnersHub
 *  - DIY forums
 *  - ContractorTalk (public threads only)
 *
 * Detects:
 *  - roof leak
 *  - storm damage
 *  - insurance issues
 *  - hail damage
 *  - need estimate/quotes
 */

const { chromium } = require("playwright");
const extractEmails = require("../utils/extractEmails.cjs");
const extractPhones = require("../utils/extractPhones.cjs");

const QUERY_KEYWORDS = [
    `"roof leak" "need help"`,
    `"hail damage" "what do I do"`,
    `"roof repair" "advice"`,
    `"insurance claim" "roof"`,
    `"roofer estimate" "question"`
];

const NEED_SIGNS = [
    "need a roofer",
    "need roof repair",
    "leak",
    "roof leak",
    "storm damage",
    "hail damage",
    "insurance claim",
    "estimate",
    "quotes",
    "emergency"
];

module.exports = async function seekersForum(city, category = "roof repair") {
    console.log(`?? Forum Seeker Scraper Running: ${city}`);

    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    let results = [];

    try {
        for (const q of QUERY_KEYWORDS) {
            const googleURL = `https://www.google.com/search?q=${encodeURIComponent(
                `${q} ${city}`
            )}`;

            console.log(`?? Google forum scan: ${googleURL}`);

            try {
                await page.goto(googleURL, {
                    waitUntil: "domcontentloaded",
                    timeout: 20000
                });
            } catch (err) {
                console.log("? Forum Scraper Error:", err.message);
                continue;
            }

            // Extract outbound links Google returned
            const links = await page.$$eval("a", as =>
                as
                    .map(a => a.href)
                    .filter(h =>
                        h.startsWith("https://") &&
                        !h.includes("google.com") &&
                        !h.includes("youtube.com")
                    )
            );

            // Visit each forum link
            for (const link of links.slice(0, 12)) {
                console.log(`?? Checking forum thread: ${link}`);

                try {
                    const thread = await browser.newPage();
                    await thread.goto(link, {
                        timeout: 20000,
                        waitUntil: "domcontentloaded"
                    });

                    const html = await thread.content();
                    const lower = html.toLowerCase();

                    const isNeed = NEED_SIGNS.some(k => lower.includes(k));
                    if (!isNeed) {
                        await thread.close();
                        continue;
                    }

                    const title = await thread.title();
                    const emails = extractEmails(html);
                    const phones = extractPhones(html);

                    results.push({
                        source: "forum",
                        city,
                        title: title || "Forum Post",
                        description: html.slice(0, 2000),
                        url: link,
                        urgency: 55,
                        emails,
                        phones,
                        zipcode: null,
                        scraped_at: new Date().toISOString()
                    });

                    await thread.close();
                } catch (e) {
                    console.log("? Thread error:", e.message);
                }
            }
        }
    } catch (err) {
        console.log(`? Forum Seeker Fatal Error: ${err.message}`);
    }

    await browser.close();

    console.log(`? Forum seeker collected: ${results.length} leads`);
    return results;
};
