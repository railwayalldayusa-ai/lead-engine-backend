const { scrapePage } = require("../../utils/playwrightEngine.cjs");
const { extractDomain } = require("../../utils/helpers.cjs");
const logger = require("../../utils/logger");
const { HUNTER_API_KEY } = require("../../config/env");

module.exports = async function hunterEmails(businesses) {
    logger.info("[HUNTER] Starting domain email scraper...");

    let results = [];

    for (const biz of businesses) {
        if (!biz.url) continue;

        const domain = extractDomain(biz.url);
        if (!domain) continue;

        const url = `https://api.hunter.io/v2/domain-search?domain=${domain}&api_key=${HUNTER_API_KEY}`;

        const { success, html } = await scrapePage(url, { attempts: 2, smartExtract: false });

        if (!success) continue;

        try {
            const data = JSON.parse(html);
            if (data.data && data.data.emails) {
                for (const e of data.data.emails) {
                    results.push({
                        domain,
                        email: e.value,
                        type: e.type,
                        confidence: e.confidence,
                        source: "hunter"
                    });
                }
            }
        } catch {
            continue;
        }
    }

    return results;
};
