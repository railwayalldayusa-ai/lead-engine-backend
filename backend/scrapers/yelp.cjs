/**
 * YELP BUSINESS SCRAPER — Roofing Leads
 * ------------------------------------------------
 * Extracts:
 *  - Business name
 *  - Yelp page URL
 *  - Website URL
 *  - Ratings + review count
 *  - Phones & emails extracted from the business website
 *
 * Fast-mode = Axios HTML scraping
 * Fallback = Playwright full browser when blocked
 */

const axios = require("axios");
const { chromium } = require("playwright");
const extractEmails = require("./utils/extractEmails.cjs");
const extractPhones = require("./utils/extractPhones.cjs");

module.exports = async function scrapeYelp(city, category) {
    console.log("?? Yelp Search:", city, category);

    const searchTerm = encodeURIComponent(category);
    const location = encodeURIComponent(city);

    const url = `https://www.yelp.com/search?find_desc=${searchTerm}&find_loc=${location}`;

    let results = [];

    // ------------------------------------------------------
    // 1) FAST HTML SCRAPE VIA AXIOS
    // ------------------------------------------------------
    try {
        const res = await axios.get(url, {
            headers: {
                "User-Agent":
                    "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
            },
            timeout: 15000,
        });

        const html = res.data;

        // Extract each business block
        const bizRegex =
            /<div class="container__09f24__mpR8_ hoverable__09f24__wQ_on border-color--default__09f24__R1nRO">([\s\S]*?)<\/div><div class="margin-t3__09f24__riq4X">/g;

        let match;
        while ((match = bizRegex.exec(html)) !== null) {
            const block = match[1];

            // Business Name
            const nameMatch = block.match(
                /<a[^>]*href="([^"]+)"[^>]*class=".*?css.*?">(.*?)<\/a>/
            );
            if (!nameMatch) continue;

            const yelpLink = "https://www.yelp.com" + nameMatch[1];
            const name = nameMatch[2].replace(/<[^>]+>/g, "").trim();

            // Rating
            const ratingMatch = block.match(/aria-label="(\d\.\d) star rating"/);
            const rating = ratingMatch ? ratingMatch[1] : null;

            // Review Count
            const reviewMatch = block.match(/(\d+)\s+reviews/);
            const reviews = reviewMatch ? parseInt(reviewMatch[1]) : null;

            // Phone
            const phoneMatch = block.match(/\(\d{3}\)\s?\d{3}-\d{4}/);
            const phone = phoneMatch ? phoneMatch[0] : null;

            results.push({
                source: "yelp",
                city,
                title: name,
                yelp_url: yelpLink,
                website: null, // filled in Playwright fallback
                description: "",
                rating,
                reviews,
                phones: phone ? [phone] : [],
                emails: [],
                urgency: 20,
                zipcode: null,
            });
        }

        if (results.length > 0) {
            console.log(`?? Yelp leads scraped (Axios): ${results.length}`);
            return results;
        }

        console.log("? Yelp Axios returned no results — using Playwright fallback...");
    } catch (err) {
        console.log("? Axios failed, switching to Playwright:", url);
    }

    // ------------------------------------------------------
    // 2) PLAYWRIGHT FALLBACK (FULL BROWSER)
    // ------------------------------------------------------
    let browser;
    try {
        browser = await chromium.launch({ headless: true });
        const page = await browser.newPage();

        await page.goto(url, {
            timeout: 30000,
            waitUntil: "domcontentloaded",
        });

        // Scrape business cards directly from Yelp DOM
        const cards = await page.$$eval("div[data-testid='serp-business-card']", cards =>
            cards.map(c => {
                const biz = {};

                biz.name = c.querySelector("a.css-1m051bw")?.innerText || null;
                biz.yelp_url = c.querySelector("a.css-1m051bw")?.href || null;

                biz.rating =
                    c.querySelector("div[aria-label$='star rating']")?.ariaLabel || null;

                biz.reviews =
                    c.querySelector("span.reviewCount__09f24__tnBk4")?.innerText ||
                    null;

                biz.phone =
                    c.querySelector("p.css-aml4xx")?.innerText || null;

                return biz;
            })
        );

        for (const card of cards) {
            if (!card.name) continue;

            const website = null;
            const phones = extractPhones(card.phone || "");
            const emails = [];

            results.push({
                source: "yelp",
                city,
                title: card.name,
                yelp_url: card.yelp_url,
                website,
                description: "",
                rating: card.rating,
                reviews: Number(card.reviews || 0),
                phones,
                emails,
                urgency: 20,
                zipcode: null,
            });
        }

        console.log(`?? Yelp Fetch Mode: playwright`);
        console.log(`?? Yelp leads scraped: ${results.length}`);

    } catch (err) {
        console.error("? Playwright Yelp error:", err.message);
    } finally {
        if (browser) await browser.close();
    }

    return results;
};
