/**
 * ENHANCED GOOGLE SCRAPER
 * ---------------------------------------------------------
 * Runs Google scrape, then enriches:
 *   - metadata
 *   - phones/emails from site
 *   - business enhancement rules
 */

const google = require("../google.cjs");
const websiteScraper = require("../website/websiteScraper.cjs");
const businessEnhancer = require("../business/businessEnhancer.cjs");

module.exports = async function enhancedGoogle(city, category) {
    console.log("? Enhanced Google Scraper");

    const base = await google(city, category);
    const enriched = [];

    for (const item of base) {
        let websiteData = {};

        if (item.website) {
            try {
                websiteData = await websiteScraper(item.website);
            } catch (_) {}
        }

        const merged = {
            ...item,
            emails: websiteData.emails || [],
            phones: websiteData.phones || [],
            metadata: {
                title: websiteData.title || null
            }
        };

        enriched.push(businessEnhancer(merged));
    }

    return enriched;
};
