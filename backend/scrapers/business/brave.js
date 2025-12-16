const axios = require("axios");
const logger = require("../../utils/logger");
const { scrapePage } = require("../../utils/playwrightEngine.cjs");
const { BRAVE_SEARCH_API_KEY } = require("../../config/env");

module.exports = async function scrapeBrave(city, category) {
    logger.info(`[BRAVE] Searching Brave for: ${category} in ${city}`);

    const q = encodeURIComponent(`${category} in ${city}`);
    const url = `https://api.search.brave.com/res/v1/web/search?q=${q}`;

    try {
        const response = await axios.get(url, {
            headers: { "X-Subscription-Token": BRAVE_SEARCH_API_KEY }
        });

        if (!response.data || !response.data.web || !Array.isArray(response.data.web.results)) {
            logger.warn("[BRAVE] Empty or invalid results");
            return [];
        }

        const results = [];

        for (const entry of response.data.web.results) {
            const website = entry.url || "";
            let contacts = { emails: [], phones: [] };

            if (website) {
                logger.debug(`[BRAVE] Crawling: ${website}`);
                const scraped = await scrapePage(website);
                if (scraped.success) contacts = scraped.contacts;
            }

            results.push({
                name: entry.title || "",
                website,
                description: entry.description || "",
                city,
                emails: contacts.emails,
                phones: contacts.phones,
                source: "brave"
            });
        }

        logger.info(`[BRAVE] Done. ${results.length} results.`);
        return results;

    } catch (err) {
        logger.error("[BRAVE] Error: " + err.message);
        return [];
    }
};
