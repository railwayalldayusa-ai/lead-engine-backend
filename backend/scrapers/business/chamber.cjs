const { launchBrowser } = require("../../utils/playwrightEngine.cjs");
const { cleanText } = require("../../utils/helpers.cjs");
const CITY_LIST = require("../cityList.cjs");
const SERVICE = require("../service.cjs");
const logger = require("../../utils/logger.cjs");

module.exports = async function scrapeChamber() {
    logger.info("[CHAMBER] Starting ChamberOfCommerce scraper...");

    const results = [];

    for (const city of CITY_LIST) {
        const encodedCity = encodeURIComponent(city.replace(", TX", "").trim());
        const encodedService = encodeURIComponent(SERVICE);

        const url = `https://www.chamberofcommerce.com/search?q=${encodedService}&l=${encodedCity}%2C%20TX`;

        logger.info("[CHAMBER] Fetching: " + url);

        const browser = await launchBrowser();
        const page = await browser.newPage();

        try {
            await page.goto(url, {
                timeout: 45000,
                waitUntil: "domcontentloaded"
            });

            await page.waitForTimeout(3000);

            const data = await page.$$eval(".search-results .search-result", items =>
                items.map(item => {
                    const getText = sel => {
                        const el = item.querySelector(sel);
                        return el ? el.textContent.trim() : "";
                    };
                    const getHref = sel => {
                        const el = item.querySelector(sel);
                        return el ? el.href.trim() : "";
                    };

                    return {
                        name: getText(".search-result-title a"),
                        phone: getText(".search-result-phone"),
                        address: getText(".search-result-address"),
                        website: getHref(".search-result-website a"),
                        profile: getHref(".search-result-title a")
                    };
                })
            );

            for (const entry of data) {
                if (!entry.name) continue;

                results.push({
                    source: "chamberofcommerce",
                    name: cleanText(entry.name),
                    phone: cleanText(entry.phone),
                    address: cleanText(entry.address),
                    website: cleanText(entry.website),
                    profile: cleanText(entry.profile),
                    city
                });
            }
        } catch (err) {
            logger.error("[CHAMBER] Error scraping ChamberOfCommerce for " + city + ": " + err.message);
        }

        await browser.close();
    }

    return results;
};
