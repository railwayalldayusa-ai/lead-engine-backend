const forumScraper = require("../scrapers/forums.cjs");
const qaScraper = require("../scrapers/qa.cjs");
const classScraper = require("../scrapers/classifieds.cjs");
const hoodScraper = require("../scrapers/neighborhood.cjs");
const multiAgent = require("./agents/multiAgent.cjs");

module.exports = async function seekerOrchestrator(keyword = "roof leak") {
    const sources = [
        ...await forumScraper(keyword),
        ...await qaScraper(keyword),
        ...await classScraper(keyword),
        ...await hoodScraper(keyword)
    ];

    const results = [];
    for (const rawLead of sources) {
        const processed = await multiAgent(rawLead);
        if (processed) results.push(processed);
    }
    return results;
};
