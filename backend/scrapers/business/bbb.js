const logger = require("../../utils/logger");
const { scrapePage } = require("../../utils/playwrightEngine.cjs");

module.exports = async function scrapeBBB(city, category) {
    const url = `https://www.bbb.org/search?find_country=USA&find_loc=${encodeURIComponent(city)}&find_text=${encodeURIComponent(category)}`;

    logger.info(`[BBB] Querying BBB for ${category} in ${city}`);

    const pageData = await scrapePage(url);

    if (!pageData.success) return [];

    const html = pageData.html;
    const results = [];

    const matches = [...html.matchAll(/"name":"([^"]+)"/g)];

    matches.forEach(m => {
        results.push({
            name: m[1],
            city,
            website: "",
            emails: [],
            phones: [],
            source: "bbb"
        });
    });

    logger.info(`[BBB] Extracted ${results.length} businesses.`);
    return results;
};
