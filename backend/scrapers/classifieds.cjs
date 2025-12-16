/**
 * CLASSIFIEDS SCRAPER — Roofing & Repair Leads
 * -----------------------------------------------------------
 * Scrapes PUBLIC classifieds sources for homeowners posting:
 *  - Need roof repair
 *  - Storm damage
 *  - Leak emergencies
 *  - Quotes needed
 *
 * Sources Included:
 *  - OfferUp
 *  - Facebook Marketplace (public items only)
 *  - Craigslist Services Section
 */

const axios = require("axios");
const { chromium } = require("playwright");
const extractEmails = require("./utils/extractEmails.cjs");
const extractPhones = require("./utils/extractPhones.cjs");

const KEYWORDS = [
    "roof",
    "roofing",
    "leak",
    "hail",
    "storm",
    "damage",
    "repair",
    "need roofer",
    "need repair",
    "insurance",
    "quotes",
    "estimate"
];

module.exports = async function classifiedsScraper(city, category) {
    console.log("?? Classifieds Scraper Running:", city);

    let results = [];

    const searchTerm = encodeURIComponent(`${city} ${category} repair`);

    // -------------------------------------------------------------
    // 1) OFFERUP SEARCH SCRAPER
    // -------------------------------------------------------------
    async function scrapeOfferUp() {
        const url = `https://offerup.com/search/?q=${searchTerm}`;

        console.log("?? OfferUp:", url);

        try {
            const browser = await chromium.launch({ headless: true });
            const page = await browser.newPage();
            await page.goto(url, { timeout: 20000, waitUntil: "domcontentloaded" });

            const items = await page.$$eval("a", els =>
                els
                    .filter(a => a.href.includes("/item/"))
                    .map(a => ({
                        title: a.innerText || "",
                        url: a.href
                    }))
            );

            for (const item of items) {
                const text = item.title.toLowerCase();
                if (!KEYWORDS.some(k => text.includes(k))) continue;

                results.push({
                    source: "offerup",
                    city,
                    title: item.title.trim(),
                    url: item.url,
                    description: item.title,
                    urgency: 35,
                    emails: extractEmails(item.title),
                    phones: extractPhones(item.title),
                    zipcode: null
                });
            }

            await browser.close();
        } catch (err) {
            console.log("? OfferUp error:", err.message);
        }
    }

    // -------------------------------------------------------------
    // 2) CRAIGSLIST SERVICES SECTION
    // -------------------------------------------------------------
    async function scrapeCraigslist() {
        const citySlug = city.toLowerCase().replace(/,?\s+/g, "");
        const url = `https://${citySlug}.craigslist.org/search/hss?query=${searchTerm}`;

        console.log("?? Craigslist Services:", url);

        try {
            const { data } = await axios.get(url, {
                headers: { "User-Agent": "Mozilla/5.0" }
            });

            const html = data;

            const blockRegex =
                /<li class="result-row">([\s\S]*?)<\/li>/g;

            let match;
            while ((match = blockRegex.exec(html)) !== null) {
                const block = match[1];

                const titleMatch = block.match(/result-title[^>]*>(.*?)<\/a>/);
                const urlMatch = block.match(/href="([^"]+)"/);

                if (!titleMatch || !urlMatch) continue;

                const title = titleMatch[1].trim();
                const link = urlMatch[1];

                const text = title.toLowerCase();
                if (!KEYWORDS.some(k => text.includes(k))) continue;

                results.push({
                    source: "craigslist_services",
                    city,
                    title,
                    url: link,
                    description: title,
                    urgency: 25,
                    emails: extractEmails(title),
                    phones: extractPhones(title),
                    zipcode: null
                });
            }
        } catch (err) {
            console.log("? Craigslist services error:", err.message);
        }
    }

    // -------------------------------------------------------------
    // 3) FACEBOOK MARKETPLACE (PUBLIC ITEMS ONLY)
    // -------------------------------------------------------------
    async function scrapeFacebookMarketplace() {
        const url = `https://www.facebook.com/marketplace/search/?query=${searchTerm}`;

        console.log("?? Facebook Marketplace:", url);

        try {
            const browser = await chromium.launch({ headless: true });
            const page = await browser.newPage();

            await page.goto(url, {
                timeout: 25000,
                waitUntil: "domcontentloaded"
            });

            const posts = await page.$$eval("a", links =>
                links
                    .filter(a => a.href.includes("/marketplace/item/"))
                    .map(a => ({
                        title: a.innerText,
                        url: a.href
                    }))
            );

            for (const post of posts) {
                const text = (post.title || "").toLowerCase();
                if (!KEYWORDS.some(k => text.includes(k))) continue;

                results.push({
                    source: "facebook_marketplace",
                    city,
                    title: post.title.trim(),
                    url: post.url,
                    description: post.title,
                    urgency: 30,
                    emails: extractEmails(post.title),
                    phones: extractPhones(post.title),
                    zipcode: null
                });
            }

            await browser.close();
        } catch (err) {
            console.log("? Facebook Marketplace error:", err.message);
        }
    }

    // -------------------------------------------------------------
    // EXECUTE ALL CLASSIFIED SOURCES
    // -------------------------------------------------------------
    await scrapeOfferUp();
    await scrapeCraigslist();
    await scrapeFacebookMarketplace();

    console.log(`?? Classifieds Leads Found: ${results.length}`);
    return results;
};
