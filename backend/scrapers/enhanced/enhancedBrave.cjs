/**
 * ENHANCED BRAVE SCRAPER
 * ---------------------------------------------------------
 * Brave ? Website Metadata ? Enhanced Business object
 */

const brave = require("../brave.cjs");
const websiteScraper = require("../website/websiteScraper.cjs");
const businessEnhancer = require("../business/businessEnhancer.cjs");

module.exports = async function enhancedBrave(city, category) {
    console.log("? Enhanced Brave Scraper");

    const results = await brave(city, category);
    const output = [];

    for (const r of results) {
        let websiteData = {};

        if (r.website) {
            try {
                websiteData = await websiteScraper(r.website);
            } catch (_) {}
        }

        const merged = {
            ...r,
            emails: websiteData.emails || [],
            phones: websiteData.phones || [],
            metadata: websiteData
        };

        output.push(businessEnhancer(merged));
    }

    return output;
};
