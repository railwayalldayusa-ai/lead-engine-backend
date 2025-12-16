const { launchBrowser } = require("../../utils/playwrightEngine.cjs");
const { cleanText } = require("../../utils/helpers.cjs");
const CITY_LIST = require("../cityList.cjs");
const SERVICE = require("../service.cjs");
const logger = require("../../utils/logger.cjs");

module.exports = async function scrapeThumbtack() {
    logger.info("[TT] Starting Thumbtack scraper...");

    const results = [];

    for (const city of CITY_LIST) {
        const encodedCity = encodeURIComponent(city.replace(", TX", "").trim());
        const encodedService = encodeURIComponent(SERVICE);

        const url = `https://www.thumbtack.com/search?search_query=${encodedService}&location=${encodedCity}`;

        logger.info("[TT] Fetching: " + url);

        const browser = await launchBrowser();
        const page = await browser.newPage();

        try {
            await page.goto(url, {
                timeout: 45000,
                waitUntil: "domcontentloaded"
            });

            await page.waitForTimeout(3000);

            const items = await page.$$eval("[data-testid='pro-card']", cards =>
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
                        name: txt("[data-testid='pro-name']"),
                        rating: txt("[data-testid='rating-value']"),
                        reviews: txt("[data-testid='review-count']"),
                        services: txt("[data-testid='service-list']"),
                        profile: href("a"),
                    };
                })
            );

            for (const entry of items) {
                if (!entry.name) continue;

                results.push({
                    source: "thumbtack",
                    name: cleanText(entry.name),
                    rating: cleanText(entry.rating),
                    reviews: cleanText(entry.reviews),
                    services: cleanText(entry.services),
                    profile: cleanText(entry.profile),
                    city
                });
            }
        } catch (err) {
            logger.error("[TT] Thumbtack error for " + city + ": " + err.message);
        }

        await browser.close();
    }

    return results;
};
