/**
 * KIJIJI SEEKER SCRAPER
 * ------------------------------------------------------
 * Scrapes Kijiji (Canada) for roofing requests,
 * storm damage needs, emergency repairs, homeowner posts.
 */

const { chromium } = require("playwright");
const extractEmails = require("../utils/extractEmails.cjs");
const extractPhones = require("../utils/extractPhones.cjs");

module.exports = async function kijijiSeeker(city) {
    console.log("?? Kijiji seeker running...");

    const url = `https://www.kijiji.ca/b-${encodeURIComponent(
        city
    )}/roof+repair/k0l1700273`;

    let results = [];

    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();

    try {
        await page.goto(url, {
            timeout: 20000,
            waitUntil: "domcontentloaded"
        });

        const posts = await page.$$eval("a[data-listing-id]", els =>
            els.map(e => ({
                title: e.innerText,
                url: e.href
            }))
        );

        for (const post of posts) {
            const detail = await page.goto(post.url).catch(() => null);
            const html = detail ? await page.content() : "";

            if (html.toLowerCase().includes("repair")) {
                results.push({
                    source: "kijiji",
                    city,
                    title: post.title,
                    url: post.url,
                    description: `Potential homeowner roofing need: ${post.title}`,
                    urgency: 52,
                    emails: extractEmails(html),
                    phones: extractPhones(html),
                    scraped_at: new Date().toISOString()
                });
            }
        }
    } catch (err) {
        console.log("? Kijiji error:", err.message);
    }

    await browser.close();

    console.log(`? Kijiji seeker leads: ${results.length}`);
    return results;
};
