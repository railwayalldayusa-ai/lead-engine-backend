/**
 * FORUM ROOFING SCRAPER
 * ------------------------------------------------
 * Scans public forums for roofing problems:
 *  - Leaks
 *  - Storm damage
 *  - Insurance questions
 *  - Urgent homeowner needs
 *
 * Sources:
 *  - doityourself.com
 *  - homeownershub.com
 *  - diy.stackexchange.com
 *  - houzz.com discussions
 */

const axios = require("axios");
const { chromium } = require("playwright");
const extractEmails = require("./utils/extractEmails.cjs");
const extractPhones = require("./utils/extractPhones.cjs");

const ROOF_KEYWORDS = [
    "roof",
    "leak",
    "hail",
    "storm",
    "damage",
    "shingles",
    "roofer",
    "water coming",
    "repair",
    "insurance claim"
];

module.exports = async function scrapeForums(city, category) {
    console.log("?? Forum Scraper Running:", city);

    let results = [];

    const queries = [
        `https://www.doityourself.com/search?q=${encodeURIComponent(
            city + " " + category + " leak repair"
        )}`,
        `https://www.homeownershub.com/search?q=${encodeURIComponent(
            city + " roof leak"
        )}`,
        `https://diy.stackexchange.com/search?q=${encodeURIComponent(
            city + " roof"
        )}`,
        `https://www.houzz.com/discussions/query/${encodeURIComponent(
            city + " roof"
        )}`
    ];

    // ------------------------------------------------
    // HTML Scraping using AXIOS
    // ------------------------------------------------
    async function tryAxios(url) {
        try {
            const res = await axios.get(url, {
                headers: {
                    "User-Agent": "Mozilla/5.0"
                },
                timeout: 15000
            });

            const html = res.data;

            const threadRegex = /<a[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g;

            let match;
            while ((match = threadRegex.exec(html)) !== null) {
                const link = match[1];
                const title = match[2].replace(/<[^>]+>/g, "");

                const body = title.toLowerCase();

                if (!ROOF_KEYWORDS.some(k => body.includes(k))) continue;

                results.push({
                    source: "forums",
                    city,
                    title: title.trim(),
                    url: link.startsWith("http")
                        ? link
                        : url.split("/search")[0] + link,
                    description: title,
                    urgency: 40,
                    emails: extractEmails(title),
                    phones: extractPhones(title),
                    zipcode: null
                });
            }

            return true;
        } catch (err) {
            console.log("? Forum Axios failed:", err.message);
            return false;
        }
    }

    // ------------------------------------------------
    // PLAYWRIGHT FALLBACK (FULL BROWSER MODE)
    // ------------------------------------------------
    async function tryPlaywright(url) {
        let browser;
        try {
            browser = await chromium.launch({ headless: true });
            const page = await browser.newPage();

            await page.goto(url, {
                timeout: 30000,
                waitUntil: "domcontentloaded"
            });

            const threads = await page.$$eval("a", links =>
                links
                    .map(a => ({
                        title: a.innerText,
                        href: a.href
                    }))
                    .filter(t => t.title && t.href)
            );

            for (const t of threads) {
                const text = t.title.toLowerCase();
                if (!ROOF_KEYWORDS.some(k => text.includes(k))) continue;

                results.push({
                    source: "forums",
                    city,
                    title: t.title,
                    url: t.href,
                    description: t.title,
                    urgency: 40,
                    emails: extractEmails(t.title),
                    phones: extractPhones(t.title),
                    zipcode: null
                });
            }

        } catch (err) {
            console.log("? Forum Playwright error:", err.message);
        } finally {
            if (browser) await browser.close();
        }
    }

    // ------------------------------------------------
    // EXECUTE FORUM SCRAPING PIPELINE
    // ------------------------------------------------
    for (const url of queries) {
        console.log("?? Forum URL:", url);

        const axiosWorked = await tryAxios(url);

        if (!axiosWorked) {
            console.log("? Switching to Playwright for:", url);
            await tryPlaywright(url);
        }
    }

    console.log(`?? Forum Leads Found: ${results.length}`);
    return results;
};
