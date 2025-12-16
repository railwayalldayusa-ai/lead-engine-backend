const { launchBrowser } = require("../../utils/playwrightEngine.cjs");
const { cleanText } = require("../../utils/helpers.cjs");
const CITY_LIST = require("../cityList.cjs");
const SERVICE = require("../service.cjs");
const logger = require("../../utils/logger.cjs");

module.exports = async function scrapeCraigslistBusiness() {
    logger.info("[CL-BIZ] Starting Craigslist BUSINESS scraper...");

    const results = [];

    for (const city of CITY_LIST) {
        const base = city.split(",")[0].toLowerCase().replace(/\s+/g, "");
        const encodedService = encodeURIComponent(SERVICE);

        // Craigslist city URL pattern
        const url = `https://${base}.craigslist.org/search/biz?query=${encodedService}`;

        logger.info("[CL-BIZ] Fetching: " + url);

        const browser = await launchBrowser();
        const page = await browser.newPage();

        try {
            await page.goto(url, {
                timeout: 45000,
                waitUntil: "domcontentloaded"
            });

            await page.waitForTimeout(2000);

            const items = await page.$$eval(".result-row", rows =>
                rows.map(row => {
                    const getText = sel => {
                        const el = row.querySelector(sel);
                        return el ? el.innerText.trim() : "";
                    };
                    const getLink = sel => {
                        const el = row.querySelector(sel);
                        return el ? el.href.trim() : "";
                    };

                    return {
                        title: getText(".result-title"),
                        price: getText(".result-price"),
                        date: getText("time"),
                        snippet: getText(".result-snippet"),
                        url: getLink(".result-title")
                    };
                })
            );

            // Clean and push
            for (const post of items) {
                if (!post.title) continue;

                results.push({
                    source: "craigslist_business",
                    title: cleanText(post.title),
                    price: cleanText(post.price),
                    date: cleanText(post.date),
                    snippet: cleanText(post.snippet),
                    url: cleanText(post.url),
                    city
                });
            }
        } catch (err) {
            logger.error("[CL-BIZ] Error scraping Craigslist for " + city + ": " + err.message);
        }

        await browser.close();
    }

    return results;
};
