/**
 * ROOFING ADS SEEKER SCRAPER
 * ------------------------------------------------------
 * Scrapes Craigslist roofing ads—but filters ONLY posts
 * written by homeowners seeking help, NOT contractors.
 */

const { chromium } = require("playwright");
const extractPhones = require("../utils/extractPhones.cjs");
const extractEmails = require("../utils/extractEmails.cjs");

module.exports = async function roofingAdsSeeker(city, category = "roofing") {
    console.log("?? Craigslist Roofing Ads seeker running...");

    const slug = city.toLowerCase().replace(/,?\s+/g, "");
    const url = `https://${slug}.craigslist.org/search/sss?query=${encodeURIComponent(
        `${category} help`
    )}`;

    let results = [];

    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    try {
        await page.goto(url, {
            timeout: 20000,
            waitUntil: "domcontentloaded"
        });

        const items = await page.$$eval(".result-row", rows =>
            rows.map(r => ({
                title: r.querySelector(".result-title")?.innerText ?? "",
                url: r.querySelector(".result-title")?.href ?? "",
                snippet: r.querySelector(".result-description")?.innerText ?? ""
            }))
        );

        const NEED_KEYWORDS = [
            "need roofer",
            "need roof repair",
            "leak",
            "hail damage",
            "storm damage",
            "repair needed"
        ];

        const filtered = items.filter(item => {
            const t = (item.title + " " + item.snippet).toLowerCase();
            return NEED_KEYWORDS.some(k => t.includes(k));
        });

        for (const f of filtered) {
            const detail = await page.goto(f.url).catch(() => null);
            const html = detail ? await page.content() : "";

            results.push({
                source: "craigslist-roofing-ads",
                city,
                title: f.title,
                url: f.url,
                description: f.snippet,
                urgency: 55,
                emails: extractEmails(html),
                phones: extractPhones(html),
                scraped_at: new Date().toISOString()
            });
        }
    } catch (err) {
        console.log("? Roofing Ads error:", err.message);
    }

    await browser.close();
    console.log(`? Roofing ads seeker returned: ${results.length}`);
    return results;
};
