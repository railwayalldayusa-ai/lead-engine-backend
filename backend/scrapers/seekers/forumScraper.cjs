/**
 * FORUM SEEKER SCRAPER
 * ------------------------------------------------------
 * Searches discussion forums for homeowners needing help:
 *   - Reddit (via Google deep links)
 *   - Quora
 *   - HomeOwnersHub
 *   - DIY forums
 *   - Storm/repair message boards
 *
 * Playwright is used as fallback when axios is blocked.
 */

const axios = require("axios");
const { chromium } = require("playwright");
const extractEmails = require("../utils/extractEmails.cjs");
const extractPhones = require("../utils/extractPhones.cjs");

module.exports = async function forumScraper(city, category = "roof repair") {
    console.log("?? Forum Seeker Scraper Running:", city);

    const query = `"roof leak" "need help" ${city} OR "roof repair" ${city}`;
    const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;

    let leads = [];

    // ------------------------------------------------------
    // 1. FETCH GOOGLE SEARCH RESULTS (HTML)
    // ------------------------------------------------------
    async function fetchGoogleHtml() {
        try {
            const res = await axios.get(googleUrl, {
                headers: { "User-Agent": "Mozilla/5.0" },
                timeout: 15000
            });
            return res.data;
        } catch (err) {
            console.log("? Google HTML blocked. Switching to Playwright.");
            return await fetchGoogleWithPlaywright();
        }
    }

    // ------------------------------------------------------
    // 2. PLAYWRIGHT FALLBACK
    // ------------------------------------------------------
    async function fetchGoogleWithPlaywright() {
        try {
            const browser = await chromium.launch({ headless: true });
            const page = await browser.newPage();
            await page.goto(googleUrl, { timeout: 20000 });

            const html = await page.content();
            await browser.close();
            return html;
        } catch (err) {
            console.log("? Forum Scraper Playwright Error:", err.message);
            return "";
        }
    }

    const html = await fetchGoogleHtml();
    const links = [...new Set(
        Array.from(html.matchAll(/href="(https?:\/\/[^"]+)"/g)).map(m => m[1])
    )];

    // ------------------------------------------------------
    // Filter for forum sources
    // ------------------------------------------------------
    const allowedDomains = [
        "reddit.com",
        "quora.com",
        "homeownershub.com",
        "doityourself.com",
        "houzz.com",
        "city-data.com",
        "stormers.com",
        "homeimprovement.com"
    ];

    const forumLinks = links.filter(l =>
        allowedDomains.some(d => l.includes(d))
    );

    // ------------------------------------------------------
    // 3. SCRAPE EACH FORUM PAGE FOR NEED SIGNALS
    // ------------------------------------------------------
    async function scrapeForums() {
        for (const link of forumLinks) {
            try {
                const res = await axios.get(link, {
                    headers: { "User-Agent": "Mozilla/5.0" },
                    timeout: 15000
                });

                const text = res.data.toLowerCase();

                const NEED_SIGNS = [
                    "roof leak",
                    "need roofer",
                    "water coming",
                    "hail damage",
                    "storm damage",
                    "repair my roof",
                    "emergency repair",
                    "insurance denied",
                    "quote needed",
                    "any recommendations",
                    "roofer near"
                ];

                const isNeed = NEED_SIGNS.some(k => text.includes(k));
                if (!isNeed) continue;

                leads.push({
                    source: "forum",
                    city,
                    title: link.split("/")[2],
                    description: text.slice(0, 2000),
                    url: link,
                    urgency: 70,
                    emails: extractEmails(text),
                    phones: extractPhones(text),
                    scraped_at: new Date().toISOString()
                });
            } catch (err) {
                console.log("? Forum scrape error:", err.message);
            }
        }
    }

    await scrapeForums();

    console.log(`?? Forum seeker leads: ${leads.length}`);
    return leads;
};
