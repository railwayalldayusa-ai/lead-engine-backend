const { launchBrowser } = require("../../utils/playwrightEngine.cjs");
const { cleanText } = require("../../utils/helpers.cjs");
const CITY_LIST = require("../cityList.cjs");
const SERVICE = require("../service.cjs");
const logger = require("../../utils/logger.cjs");

module.exports = async function scrapeHouzz() {
    logger.info("[HOUZZ] Starting Houzz scraper...");

    const results = [];

    for (const city of CITY_LIST) {
        const cityShort = city.replace(", TX", "").trim().replace(/\s+/g, "-");
        const serviceSlug = SERVICE.toLowerCase().replace(/\s+/g, "-");

        const url = `https://www.houzz.com/professionals/${serviceSlug}/${cityShort}-tx-us`;

        logger.info("[HOUZZ] Fetching: " + url);

        const browser = await launchBrowser();
        const page = await browser.newPage();

        try {
            await page.goto(url, {
                timeout: 45000,
                waitUntil: "domcontentloaded"
            });

            await page.waitForTimeout(3000);

            const items = await page.$$eval("li.hz-pro-search-results__item", cards =>
                cards.map(card => {
                    const txt = sel => {
                        const el = card.querySelector(sel);
                        return el ? el.textContent.trim() : "";
                    };
                    const href = sel => {
                        const el = card.querySelector(sel);
                        return el ? el.href.trim() : "";
                    };

                    return {
                        name: txt("a[data-comp-id='pro-title']"),
                        rating: txt("span.hz-star-rating__rating-number"),
                        reviews: txt("span.hz-star-rating__review-string"),
                        services: txt(".hz-pro-search-results__services"),
                        profile: href("a[data-comp-id='pro-title']")
                    };
                })
            );

            for (const entry of items) {
                if (!entry.name) continue;

                results.push({
                    source: "houzz",
                    name: cleanText(entry.name),
                    rating: cleanText(entry.rating),
                    reviews: cleanText(entry.reviews),
                    services: cleanText(entry.services),
                    profile: cleanText(entry.profile),
                    city
                });
            }
        } catch (err) {
            logger.error("[HOUZZ] Error scraping " + city + ": " + err.message);
        }

        await browser.close();
    }

    return results;
};
