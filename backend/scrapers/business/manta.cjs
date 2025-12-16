const { launchBrowser } = require("../../utils/playwrightEngine.cjs");
const { cleanText } = require("../../utils/helpers.cjs");
const CITY_LIST = require("../cityList.cjs");
const SERVICE = require("../service.cjs");
const logger = require("../../utils/logger.cjs");

module.exports = async function scrapeManta() {
    logger.info("[MANTA] Starting Manta scraper...");

    const results = [];

    for (const city of CITY_LIST) {
        const encodedCity = encodeURIComponent(city.replace(", TX", "").trim());
        const encodedService = encodeURIComponent(SERVICE);

        const url = `https://www.manta.com/search?search_source=business&search=${encodedService}&location=${encodedCity}%2C%20TX`;
        logger.info("[MANTA] Fetching: " + url);

        const browser = await launchBrowser();
        const page = await browser.newPage();

        try {
            await page.goto(url, {
                timeout: 45000,
                waitUntil: "domcontentloaded"
            });

            await page.waitForTimeout(3000);

            const data = await page.$$eval(".result-item", items =>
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
                        name: getText(".result-name a"),
                        phone: getText(".result-phone"),
                        address: getText(".result-address"),
                        website: getHref(".result-website a"),
                        profile: getHref(".result-name a"),
                        description: getText(".result-description")
                    };
                })
            );

            for (const entry of data) {
                if (!entry.name) continue;

                results.push({
                    source: "manta",
                    name: cleanText(entry.name),
                    phone: cleanText(entry.phone),
                    address: cleanText(entry.address),
                    website: cleanText(entry.website),
                    profile: cleanText(entry.profile),
                    description: cleanText(entry.description),
                    city
                });
            }
        } catch (err) {
            logger.error("[MANTA] Error scraping Manta for " + city + ": " + err.message);
        }

        await browser.close();
    }

    return results;
};
