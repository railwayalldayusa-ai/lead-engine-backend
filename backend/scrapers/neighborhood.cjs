/**
 * NEIGHBORHOOD SCRAPER — PREMIUM DEEP CRAWL MODE
 * ------------------------------------------------------------------
 * TARGETS:
 *   - NextDoor public search (surface-level posts)
 *   - NextDoor deep thread crawling (multiple layers)
 *   - HOA / Community forums (public sections)
 *   - Local subreddits (city-specific)
 *
 * PURPOSE:
 *   Capture HIGH-INTENT homeowner NEED:
 *     • hail damage
 *     • roof leaks
 *     • urgent repairs
 *     • storm emergency situations
 *
 * OUTPUT:
 *   - Title
 *   - Description
 *   - Source URL
 *   - Emails, Phones (extracted automatically)
 *   - ZIP (if present)
 *   - Urgency score (0–100)
 */

const axios = require("axios");
const { chromium } = require("playwright");
const extractEmails = require("./utils/extractEmails.cjs");
const extractPhones = require("./utils/extractPhones.cjs");

const NEED_KEYWORDS = [
    "leak",
    "leaking",
    "hail",
    "storm",
    "wind",
    "tree fell",
    "insurance",
    "water coming",
    "roof collapse",
    "urgent",
    "roofer?",
    "need roofer",
    "need repair",
    "quote needed",
    "estimate"
];

function scoreUrgency(text) {
    const t = text.toLowerCase();
    let score = 0;

    if (t.includes("urgent") || t.includes("emergency")) score += 40;
    if (t.includes("leak") || t.includes("water")) score += 30;
    if (t.includes("hail") || t.includes("storm")) score += 25;
    if (t.includes("insurance")) score += 20;
    if (t.includes("need") && t.includes("roofer")) score += 15;

    return Math.min(score, 100);
}

async function scrapeNextDoorSurface(city) {
    const url = `https://nextdoor.com/search/?query=${encodeURIComponent(
        city + " roof leak"
    )}`;

    console.log("?? NextDoor Surface:", url);

    let browser, results = [];

    try {
        browser = await chromium.launch({ headless: true });
        const page = await browser.newPage();

        await page.goto(url, {
            timeout: 25000,
            waitUntil: "domcontentloaded"
        });

        const links = await page.$$eval("a", as =>
            as
                .filter(a => a.href.includes("/post/"))
                .map(a => a.href)
        );

        links.forEach(link => {
            results.push({
                url: link,
                source: "nextdoor_surface"
            });
        });

        console.log("?? NextDoor Surface Links:", results.length);
    } catch (err) {
        console.log("? NextDoor Surface Error:", err.message);
    } finally {
        if (browser) await browser.close();
    }

    return results;
}

async function scrapeNextDoorDeep(links, city) {
    console.log("?? NextDoor Deep Crawl Starting…");

    let browser, results = [];

    try {
        browser = await chromium.launch({ headless: true });
        const page = await browser.newPage();

        for (const link of links) {
            try {
                await page.goto(link, {
                    timeout: 25000,
                    waitUntil: "domcontentloaded"
                });

                const html = await page.content();
                const title = await page.title();

                const bodyText = html.replace(/<[^>]+>/g, " ").toLowerCase();

                if (!NEED_KEYWORDS.some(k => bodyText.includes(k))) continue;

                const zip = (bodyText.match(/\b75\d{3}\b/) || [null])[0];

                results.push({
                    source: "nextdoor_deep",
                    city,
                    title,
                    url: link,
                    description: bodyText.slice(0, 2000),
                    emails: extractEmails(html),
                    phones: extractPhones(html),
                    zipcode: zip,
                    urgency: scoreUrgency(bodyText)
                });

                console.log("? NextDoor Deep Lead Found:", title);
            } catch (err) {
                console.log("? NextDoor Deep Error:", err.message);
                continue;
            }
        }
    } catch (err) {
        console.log("? NextDoor Deep-Crawl Failure:", err.message);
    } finally {
        if (browser) await browser.close();
    }

    return results;
}

async function scrapeCitySubreddit(city) {
    const sub = city.split(" ")[0].toLowerCase(); // "Dallas TX" ? "dallas"
    const url = `https://www.reddit.com/r/${sub}/search.json?q=roof leak OR storm damage&restrict_sr=1`;

    console.log("?? City Subreddit:", url);

    let results = [];

    try {
        const { data } = await axios.get(url, {
            headers: { "User-Agent": "Mozilla" },
            timeout: 15000
        });

        const posts = data?.data?.children || [];

        posts.forEach(p => {
            const post = p.data;
            const text = (post.title + " " + post.selftext).toLowerCase();

            if (!NEED_KEYWORDS.some(k => text.includes(k))) return;

            const zip =
                (post.selftext.match(/\b75\d{3}\b/) ||
                    post.title.match(/\b75\d{3}\b/)) ??
                [null];

            results.push({
                source: "reddit_local",
                city,
                title: post.title,
                url: "https://reddit.com" + post.permalink,
                description: post.selftext,
                emails: extractEmails(post.selftext),
                phones: extractPhones(post.selftext),
                urgency: scoreUrgency(text),
                zipcode: zip[0]
            });
        });

        console.log("?? Local Reddit Leads:", results.length);
    } catch (err) {
        console.log("? Reddit Local Error:", err.message);
    }

    return results;
}

module.exports = async function neighborhoodScraper(city, category) {
    console.log("==============================================");
    console.log("??  NEIGHBORHOOD SCRAPER — PREMIUM MODE");
    console.log("==============================================");

    // 1. Surface NextDoor links
    const surface = await scrapeNextDoorSurface(city);

    // 2. Deep crawl each thread
    const deep = await scrapeNextDoorDeep(surface, city);

    // 3. City subreddit leads
    const redditLocal = await scrapeCitySubreddit(city);

    const combined = [...deep, ...redditLocal];

    console.log(`?? Neighborhood Leads Found: ${combined.length}`);
    return combined;
};
