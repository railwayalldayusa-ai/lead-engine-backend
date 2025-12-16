/**
 * SEEKERS: CRAIGSLIST HOMEOWNER REQUEST SCRAPER
 * ------------------------------------------------------
 * This scraper detects ONLY *homeowner needs*:
 *   - roof leak
 *   - storm damage
 *   - urgent repair
 *   - someone looking for a roofer
 *
 * It *excludes* contractor ads.
 */

const { chromium } = require("playwright");
const cityList = require("../cityList.cjs");

// Keywords that indicate a REAL need
const NEED_SIGNS = [
    "need a roofer",
    "need roof repair",
    "leak",
    "roof leak",
    "water coming",
    "tree fell",
    "hail damage",
    "storm damage",
    "need repair",
    "insurance claim",
    "urgent",
    "emergency",
    "looking for roofer",
    "request quote"
];

// Contractor ads to avoid
const AVOID_SIGNS = [
    "my roofing business",
    "we offer",
    "we provide",
    "licensed roofer",
    "roofing services",
    "handyman available",
    "free estimates",
    "professional roofer"
];

module.exports = async function seekersCraigslist(serviceKeyword = "roof") {
    console.log("?? Craigslist Seekers — Scan Starting…");

    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    const results = [];

    for (const city of cityList) {
        const slug = city.toLowerCase().replace(/,?\s+/g, "");
        const url = `https://${slug}.craigslist.org/search/sss?query=${encodeURIComponent(
            serviceKeyword
        )}`;

        console.log(`?? Craigslist scanning: ${city}`);

        try {
            await page.goto(url, {
                waitUntil: "domcontentloaded",
                timeout: 30000
            });

            const posts = await page.$$eval(".result-row", rows =>
                rows.map(r => ({
                    title:
                        r.querySelector(".result-title")?.innerText ?? "",
                    url:
                        r.querySelector(".result-title")?.href ??
                        "",
                    body:
                        r.querySelector(".result-description")
                            ?.innerText ?? ""
                }))
            );

            // Filter for homeowner NEED
            for (const post of posts) {
                const fullText = (post.title + " " + post.body).toLowerCase();

                const isNeed = NEED_SIGNS.some(k =>
                    fullText.includes(k)
                );

                const isContractor = AVOID_SIGNS.some(k =>
                    fullText.includes(k)
                );

                if (!isNeed || isContractor) continue;

                results.push({
                    source: "craigslist",
                    city,
                    title: post.title,
                    description: post.body,
                    url: post.url,
                    keyword: serviceKeyword,
                    urgency: 70,
                    emails: [],
                    phones: [],
                    zipcode: null,
                    scraped_at: new Date().toISOString()
                });
            }

            console.log(
                `? ${city} ? ${results.filter(r => r.city === city).length} leads`
            );
        } catch (err) {
            console.log(`? Error scanning ${city}:`, err.message);
        }
    }

    await browser.close();
    console.log(`?? Craigslist seeker total leads: ${results.length}`);

    return results;
};
