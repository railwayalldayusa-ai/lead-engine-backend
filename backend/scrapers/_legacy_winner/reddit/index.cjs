const reddit = require("./reddit.scraper.cjs");

/**
 * Legacy compatibility wrapper
 * Ensures this module exports a FUNCTION
 */
module.exports = async function scrapeReddit(config) {
  if (typeof reddit === "function") {
    return reddit(config);
  }

  if (reddit && typeof reddit.scrape === "function") {
    return reddit.scrape(config);
  }

  throw new Error("Invalid reddit.scraper export shape");
};
