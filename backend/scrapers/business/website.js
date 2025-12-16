const logger = require("../../utils/logger");
const { scrapePage } = require("../../utils/playwrightEngine.cjs");

module.exports = async function scrapeWebsite(url) {
    logger.info(`[WEBSITE] Crawling business website: ${url}`);

    const res = await scrapePage(url, { smartExtract: true });

    if (!res.success) {
        logger.warn(`[WEBSITE] Failed loading ${url}`);
        return null;
    }

    return {
        website: url,
        emails: res.contacts.emails,
        phones: res.contacts.phones
    };
};
